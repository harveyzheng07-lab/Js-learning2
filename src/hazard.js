export class Hazard {
  constructor (name, description, effect) {
    Object.assign(this, { name, description, effect })
  }

  apply (player) {
    return this.effect(player)
  }
}
