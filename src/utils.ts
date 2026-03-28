import {
  files,
  ranks,
  type Color,
  type Key,
  type Memo,
  type Position,
  type State,
} from "./types"

export const keys = files.map((f) => ranks.map((r) => `${f}${r}` as Key)).flat()

export type BoxType<T> = {
  map: (f: (t: T) => T) => BoxType<T>
  fold: (f: (t: T) => T) => T
  toString: () => void
}

export const Box = <T>(t: T): BoxType<T> => ({
  map: (f: (t: T) => T) => Box(f(t)),
  fold: (f: (t: T) => T) => f(t),
  toString: () => {
    console.log(t)
  },
})

export function memo<A>(f: () => A): Memo<A> {
  let v: A | undefined
  const ret = (): A => {
    if (v === undefined) v = f()
    return v
  }
  ret.clear = () => {
    v = undefined
  }
  return ret
}

export const id = <T>(id: T) => id

export const keyToPosition = (k: Key): Position => [
  k.charCodeAt(0) - 96,
  k.charCodeAt(1) - 48,
]

export function isEmpty(obj: any) {
  for (const prop in obj) {
    if (Object.hasOwn(obj, prop)) {
      return false
    }
  }

  return true
}

export const getPositionFromBound =
  (state: State) =>
  (p: Position): Position => {
    const x = Math.floor(
      (p[0] * state.bounds().width) / 8 / state.bounds().width / 8,
    )
    const y = Math.floor(
      (p[1] * state.bounds().width) / 8 / state.bounds().width / 8,
    )
    return [x, y]
  }

export const getKeyFromPosition = (p: Position) =>
  keys[Math.abs(8 * p[0] + p[1])]

export const getElementByKey =
  (state: State) =>
  (key: Key): HTMLElement | null => {
    const {board} = state
    let el = board.firstChild as HTMLElement
    while (el) {
      if (el.dataset.key?.startsWith(key)) {
        return el
      }
      el = el.nextSibling as HTMLElement
    }
    return null
  }

export const swithTurn = (turn: Color): Color =>
  turn === "black" ? "white" : "black"

export const swapValues = (el: HTMLElement, target: HTMLElement) => {
  console.log(target.dataset.value, el.dataset.value)
  target.dataset.value = el.dataset.value
  el.dataset.value = "square"
}
