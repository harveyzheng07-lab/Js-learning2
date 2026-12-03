import { Location } from './location.js'
import { Item, makePotion } from './item.js'
import { Hazard } from './hazard.js'

export const layout = [
  '..#..K',
  '#T#.#.',
  'P.....',
  '.##T#.',
  '...#..',
  '.T...X'
]

const terrainNames = { '#': 'wall', X: 'exit', T: 'trap' }

export class World {
  generateMap (rows) {
    this.grid = rows.map((line, row) => Array.from(line, (symbol, col) => {
      const terrain = terrainNames[symbol] ?? 'floor'
      const items = []
      const hazards = []
      if (symbol === 'K') items.push(new Item('key', 'Gold key', 'Opens the exit'))
      if (symbol === 'P') items.push(makePotion(1))
      if (symbol === 'T') hazards.push(new Hazard('Spikes', 'Costs one health point', player => player.takeDamage(1)))
      return new Location(row, col, terrain, terrain, items, hazards)
    }))
    return this.grid
  }

  getLocation (row, col) {
    return this.grid?.[row]?.[col] ?? null
  }

  * tiles () {
    for (const row of this.grid) yield * row
  }
}
