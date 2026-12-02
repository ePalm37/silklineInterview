export interface State {
    time: number,
    activeIndexes: number[]
}
export class StopLightController {
  currentState: State
  nextState: State
  states: State[]
  currentStateIndex: number
  constructor(sequence: State[]) {
    this.currentState = sequence[0]
    this.nextState = { time: 0, activeIndexes: [] }
    this.states = sequence
    this.currentStateIndex = 0
  }

  changeState() {
    const currentIndex = this.states.findIndex(state => state === this.currentState)
    const nextIndex = currentIndex + 1 < this.states.length ? currentIndex + 1 : 0
    this.currentStateIndex = nextIndex
    this.currentState = this.states[nextIndex]
    this.nextState = this.states[nextIndex + 1 < this.states.length ? nextIndex + 1 : 0]
  }
}