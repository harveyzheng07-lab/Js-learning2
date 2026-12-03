import { describe, expect, it, vi } from 'vitest'
import { mount } from '../src/browser.js'

function fakeElement () {
  const listeners = new Map()
  return {
    hidden: true,
    children: [],
    textContent: '',
    classList: { add: vi.fn() },
    focus: vi.fn(),
    addEventListener: (name, handler) => listeners.set(name, handler),
    emit: (name, payload) => listeners.get(name)(payload),
    replaceChildren () { this.children = [] },
    append (child) { this.children.push(child) }
  }
}

function setup () {
  const elements = new Map()
  const document = Object.assign(fakeElement(), {
    createElement: vi.fn(fakeElement),
    getElementById: id => {
      if (!elements.has(id)) elements.set(id, fakeElement())
      return elements.get(id)
    }
  })
  const game = mount(document)
  return { document, game, get: document.getElementById }
}

describe('Browser adapter', () => {
  it('renders the grid and updates the DOM after keyboard input and defeat', () => {
    const { document, get, game } = setup()
    const press = key => {
      const preventDefault = vi.fn()
      document.emit('keydown', { key, preventDefault })
      expect(preventDefault).toHaveBeenCalled()
    }
    get('start').emit('click')
    expect(get('map').children).toHaveLength(36)
    expect(get('play').hidden).toBe(false)
    press('ArrowRight')
    expect(get('map').children[1].children).toHaveLength(1)
    press('ArrowDown')
    expect(get('health').textContent).toContain('2 / 3')
    press('ArrowDown')
    press('ArrowLeft')
    press('e')
    expect(get('inventory').textContent).toBe('Restoration potion')
    game.player.moveTo(0, 1)
    game.player.takeDamage(1)
    press('ArrowDown')
    expect(get('ending').hidden).toBe(false)
    expect(get('restart').focus).toHaveBeenCalledOnce()
    get('restart').emit('click')
    expect(get('ending').hidden).toBe(true)
  })

  it('ignores held and modified movement keys', () => {
    const { document, get, game } = setup()
    get('start').emit('click')
    const preventDefault = vi.fn()
    document.emit('keydown', { key: 'ArrowRight', repeat: true, preventDefault })
    expect(preventDefault).toHaveBeenCalledOnce()
    document.emit('keydown', { key: 'ArrowRight', altKey: true, preventDefault })
    expect(preventDefault).toHaveBeenCalledOnce()
    expect(game.player.col).toBe(0)
  })

  it('toggles fullscreen and reports rejected requests', async () => {
    const { document, get } = setup()
    const shell = get('shell')
    shell.requestFullscreen = vi.fn().mockResolvedValue(undefined)
    document.exitFullscreen = vi.fn().mockResolvedValue(undefined)
    await get('fullscreen').emit('click')
    expect(shell.requestFullscreen).toHaveBeenCalledOnce()
    document.fullscreenElement = shell
    document.emit('fullscreenchange')
    expect(get('fullscreen').textContent).toBe('Exit fullscreen')
    await get('fullscreen').emit('click')
    expect(document.exitFullscreen).toHaveBeenCalledOnce()
    document.fullscreenElement = null
    shell.requestFullscreen.mockRejectedValue(new Error('Denied'))
    await get('fullscreen').emit('click')
    expect(get('fullscreen-status').textContent).toMatch(/unavailable/)
  })
})
