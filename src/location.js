export class Location {
  constructor (row, col, terrain, description, items = [], hazards = []) {
    Object.assign(this, { row, col, terrain, description, items, hazards })
  }

  takeItem () {
    return this.items.shift() ?? null
  }
}
