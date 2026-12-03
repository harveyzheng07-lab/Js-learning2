import { World, layout } from './world.js'
import { Player } from './player.js'

const directions = new Map([
  ['ArrowUp', [-1, 0]], ['ArrowDown', [1, 0]],
  ['ArrowLeft', [0, -1]], ['ArrowRight', [0, 1]]
])

export class Game {
  phase = 'welcome'

  start () {
    this.world = new World()
    this.world.generateMap(layout)
    this.player = new Player()
    this.phase = 'playing'
  }

  handleCommand (command) {
    if (this.phase !== 'playing') return ''
    const { player, world } = this
    const direction = directions.get(command)
    if (direction) {
      const row = player.row + direction[0]
      const col = player.col + direction[1]
      const tile = world.getLocation(row, col)
      if (!tile || tile.terrain === 'wall') return 'The path is blocked.'
      player.moveTo(row, col)
      for (const hazard of tile.hazards) hazard.apply(player)
      this.checkOutcome()
      if (tile.hazards.length) return 'Spikes! You lost one health point.'
      if (tile.terrain === 'exit' && this.phase === 'playing') return 'Find the gold key to open this gate.'
      return ''
    }

    if (command === 'e') {
      const item = world.getLocation(player.row, player.col).takeItem()
      if (!item) return 'There is nothing to pick up here.'
      player.addItem(item)
      return 'Picked up ' + item.name + '.'
    }

    if (command === 'u') {
      const potion = player.inventory.find(item => item.id === 'potion')
      if (!potion) return 'You have no potion.'
      if (!potion.perform('use', player)) return 'Your health is already full.'
      player.removeItem(potion)
      return 'Restored one health point.'
    }

    return ''
  }

  checkOutcome () {
    if (this.phase !== 'playing') return this.phase
    const { player, world } = this
    if (player.health === 0) this.phase = 'lost'
    else if (world.getLocation(player.row, player.col).terrain === 'exit' &&
      player.inventory.some(item => item.id === 'key')) this.phase = 'won'
    return this.phase
  }
}
