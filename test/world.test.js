import { describe, expect, it } from 'vitest'
import { World } from '../src/world.js'

describe('World', () => {
  it('generates an independent map and iterates it in row order', () => {
    const world = new World()
    const grid = world.generateMap(['#K', 'TX'])
    expect([...world.tiles()]).toEqual(grid.flat())
    expect(world.getLocation(-1, 0)).toBeNull()
    expect(world.getLocation(0, 2)).toBeNull()
    expect(world.getLocation(0, 0).terrain).toBe('wall')
    world.getLocation(0, 1).takeItem()
    expect(world.generateMap(['#K'])[0][1].items).toHaveLength(1)
  })
})
