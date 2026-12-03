import { describe, expect, it } from 'vitest'
import { makePotion } from '../src/item.js'
import { Player } from '../src/player.js'

describe('Item', () => {
  it('dispatches known actions and reports when healing has no effect', () => {
    const player = new Player()
    const potion = makePotion(2)
    expect(potion.perform('missing', player)).toBe(false)
    expect(potion.perform('use', player)).toBe(false)
    player.takeDamage(2)
    expect(potion.perform('use', player)).toBe(true)
    expect(player.health).toBe(3)
  })
})
