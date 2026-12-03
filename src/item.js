export class Item {
  constructor (id, name, description, actions = {}) {
    Object.assign(this, { id, name, description, actions })
  }

  perform (actionName, player) {
    return this.actions[actionName]?.(player) ?? false
  }
}

export function makePotion (amount) {
  return new Item('potion', 'Restoration potion', 'Restores health', {
    use: player => {
      const before = player.health
      return player.heal(amount) > before
    }
  })
}
