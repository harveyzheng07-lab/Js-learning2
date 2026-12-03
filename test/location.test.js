import { describe, expect, it } from 'vitest'
import { Location } from '../src/location.js'

describe('Location', () => {
  it('stores its description and hazards and removes items once', () => {
    const location = new Location(1, 2, 'trap', 'Spikes', ['key'], ['danger'])
    expect(location.description).toBe('Spikes')
    expect(location.hazards).toEqual(['danger'])
    expect(location.takeItem()).toBe('key')
    expect(location.takeItem()).toBeNull()
  })
})
