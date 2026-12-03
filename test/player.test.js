import { describe, expect, it } from 'vitest'
import { Player } from '../src/player.js'

describe('Player', () => {
  it('moves and manages inventory by identity', () => {
    const player = new Player()
    const item = {}
    player.moveTo(1, 2)
    expect([player.row, player.col]).toEqual([1, 2])
    player.addItem(item)
    expect(player.inventory).toEqual([item])
    expect(player.removeItem({})).toBe(false)
    expect(player.removeItem(item)).toBe(true)
  })

  it('bounds health and returns the updated value', () => {
    const player = new Player()
    expect(player.takeDamage(5)).toBe(0)
    expect(player.heal(1)).toBe(1)
    expect(player.heal(5)).toBe(3)
  })
})
