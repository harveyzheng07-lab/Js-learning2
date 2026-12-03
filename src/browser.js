import { Game } from './game.js'

const commands = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'e', 'u'])

export function mount (document) {
  const game = new Game()
  const byId = id => document.getElementById(id)
  const shell = byId('shell')
  const map = byId('map')
  const status = byId('status')
  const restart = byId('restart')

  function render (message = '', damage = false) {
    const { player } = game
    byId('welcome').hidden = true
    byId('play').hidden = false
    byId('health').textContent = 'Health ' + player.health + ' / 3'
    byId('inventory').textContent = player.inventory.map(item => item.name).join(', ') || 'Empty'
    status.textContent = message
    map.replaceChildren()
    for (const tile of game.world.tiles()) {
      const cell = document.createElement('div')
      cell.classList.add('tile', 'tile-' + (tile.items[0]?.id ?? tile.terrain))
      cell.title = tile.items[0]?.name ?? tile.description
      if (tile.row === player.row && tile.col === player.col) {
        const marker = document.createElement('span')
        marker.classList.add('explorer')
        if (damage) marker.classList.add('hurt')
        marker.textContent = '⌖'
        marker.title = 'Explorer'
        cell.append(marker)
      }
      map.append(cell)
    }
    const finished = game.phase !== 'playing'
    byId('ending').hidden = !finished
    byId('result').textContent = game.phase === 'won' ? 'You escaped!' : 'The ruins claimed you.'
    if (finished) restart.focus()
  }

  function start () {
    game.start()
    render()
    map.focus()
  }

  byId('start').addEventListener('click', start)
  restart.addEventListener('click', start)
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
    const command = event.key.length === 1 ? event.key.toLowerCase() : event.key
    if (!commands.has(command) || game.phase !== 'playing') return
    event.preventDefault()
    if (event.repeat) return
    const health = game.player.health
    const message = game.handleCommand(command)
    render(message, game.player.health < health)
  })
  byId('fullscreen').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await shell.requestFullscreen()
      byId('fullscreen-status').textContent = ''
    } catch {
      byId('fullscreen-status').textContent = 'Fullscreen is unavailable.'
    }
  })
  document.addEventListener('fullscreenchange', () => {
    byId('fullscreen').textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen'
  })
  return game
}
