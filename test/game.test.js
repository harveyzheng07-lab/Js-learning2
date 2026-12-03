import { beforeEach, describe, expect, it } from 'vitest'
import { Game } from '../src/game.js'

describe('Game', () => {
  let game
  beforeEach(() => {
    game = new Game()
    game.start()
  })

  it('starts fresh and restarts after defeat', () => {
    game.player.takeDamage(3)
    expect(game.checkOutcome()).toBe('lost')
    expect(game.handleCommand('ArrowRight')).toBe('')
    expect(game.player.col).toBe(0)
    game.start()
    expect(game.phase).toBe('playing')
    expect(game.player.health).toBe(3)
  })

  it('blocks walls and edges and applies hazards on entry', () => {
    expect(game.handleCommand('ArrowLeft')).toMatch(/blocked/)
    expect(game.handleCommand('ArrowDown')).toMatch(/blocked/)
    expect(game.player.health).toBe(3)
    game.handleCommand('ArrowRight')
    game.handleCommand('ArrowDown')
    expect(game.player.health).toBe(2)
  })

  it('picks up and consumes a potion after damage', () => {
    for (const key of ['ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'e']) game.handleCommand(key)
    expect(game.player.inventory[0].id).toBe('potion')
    game.handleCommand('u')
    expect(game.player.health).toBe(3)
    expect(game.player.inventory).toEqual([])
  })

  it('checks the exit for the key and supports a complete winning route', () => {
    game.player.moveTo(5, 5)
    expect(game.checkOutcome()).toBe('playing')
    game.start()
    const route = ['ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowRight',
      'ArrowRight', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'e',
      'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown']
    for (const key of route) game.handleCommand(key)
    expect(game.phase).toBe('won')
    expect(game.player.health).toBe(2)
  })
})
