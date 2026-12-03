export class Player {
  health = 3
  inventory = []
  row = 0
  col = 0

  moveTo (row, col) {
    this.row = row
    this.col = col
  }

  addItem (item) {
    this.inventory.push(item)
  }

  removeItem (item) {
    const index = this.inventory.indexOf(item)
    if (index < 0) return false
    this.inventory.splice(index, 1)
    return true
  }

  takeDamage (amount) {
    this.health = Math.max(0, this.health - amount)
    return this.health
  }

  heal (amount) {
    this.health = Math.min(3, this.health + amount)
    return this.health
  }
}
