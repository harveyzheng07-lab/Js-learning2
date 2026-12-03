import { describe, expect, it, vi } from 'vitest'
import { Hazard } from '../src/hazard.js'
import { Player } from '../src/player.js'

describe('Hazard', () => {
  it('applies the configured effect to the player', () => {
    const player = new Player()
    const effect = vi.fn(target => target.takeDamage(1))
    const hazard = new Hazard('Spikes', 'A trap', effect)
    expect(hazard.apply(player)).toBe(2)
    expect(effect).toHaveBeenCalledWith(player)
  })
})
