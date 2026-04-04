import {
  files,
  ranks,
  type Color,
  type Key,
  type Memo,
  type Pieces,
  type Position,
  type State,
} from "./types"

export const allKeys = files
  .map((f) => ranks.map((r) => `${f}${r}` as Key))
  .flat()
export const keys = [...allKeys] as const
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

export function isEmptyObject(obj: any) {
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
  allKeys[Math.abs(8 * p[0] + p[1])]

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

export const switchTurn = (turn: Color): Color =>
  turn === "black" ? "white" : "black"

export const swapValues = (el: HTMLElement, target: HTMLElement) => {
  target.dataset.value = el.dataset.value
  el.dataset.value = "square"
}

export const isEmptyPiece = (pieces: Pieces) => (k: Key) => {
  if (pieces.get(k) == "square") return true
  return false
}

export const getPreviousFile = (k: Key): Key =>
  k.replace(k[0], String.fromCharCode(k.charCodeAt(0) - 1)) as Key

export const getNextFile = (k: Key): Key =>
  k.replace(k[0], String.fromCharCode(k.charCodeAt(0) + 1)) as Key

export const getPreviousRank = (k: Key): Key =>
  k.replace(k[1], String.fromCharCode(k.charCodeAt(1) - 1)) as Key

export const getNextRank = (k: Key): Key =>
  k.replace(k[1], String.fromCharCode(k.charCodeAt(1) + 1)) as Key

/**
 *
 * @param pieces
 * @returns
 */
export const getPreviousRanks = (p: Pieces) => {
  const keys: Key[] = []
  let counter = 0
  return function loop(k: Key, interne = false) {
    if (isEmptyPiece(p)(k) && counter == 0 && !interne) return keys
    counter++
    const previousKey = getPreviousRank(k)
    if (previousKey.charCodeAt(1) < "1".charCodeAt(0)) return keys
    if (p.get(k) == p.get(previousKey)) {
      return keys
    }
    if (isEmptyPiece(p)(previousKey)) {
      keys.push(previousKey)
    }
    loop(previousKey)
    return keys
  }
}

export const canJump = (p: Pieces) => {
  let keys: Key[] = []
  let isAlready = new Set<Key>()

  return function loop(k: Key) {
    if (isAlready.has(k)) return keys
    isAlready.add(k)

    if (k.charCodeAt(0) > "h".charCodeAt(0)) return keys
    if (k.charCodeAt(1) > "8".charCodeAt(0)) return keys
    if (k.charCodeAt(0) < "a".charCodeAt(0)) return keys
    if (k.charCodeAt(1) < "1".charCodeAt(0)) return keys

    const down = getNextRank(k)
    const downDown = getNextRank(down)
    if (!isEmptyPiece(p)(down) && isEmptyPiece(p)(downDown)) {
      keys.push(downDown)
      loop(downDown)
    }

    const up = getPreviousRank(k)
    const upUP = getPreviousRank(up)
    if (!isEmptyPiece(p)(up) && isEmptyPiece(p)(upUP)) {
      keys.push(upUP)
      loop(upUP)
    }

    const right = getNextFile(k)
    const rightRight = getNextFile(right)
    if (!isEmptyPiece(p)(right) && isEmptyPiece(p)(rightRight)) {
      keys.push(rightRight)
      loop(rightRight)
    }

    const left = getPreviousFile(k)
    const leftLeft = getPreviousFile(left)
    if (!isEmptyPiece(p)(left) && isEmptyPiece(p)(leftLeft)) {
      keys.push(leftLeft)
      loop(leftLeft)
    }

    return keys
  }
}

export const canMove = (p: Pieces) => (k: Key) => {
  if (isEmptyPiece(p)(k)) return []
  const keys: Key[] = []
  const up = getPreviousRank(k)
  const down = getNextRank(k)
  const left = getPreviousFile(k)
  const right = getNextFile(k)
  if (isEmptyPiece(p)(up)) {
    keys.push(up)
  }
  if (isEmptyPiece(p)(down)) {
    keys.push(down)
  }
  if (isEmptyPiece(p)(left)) {
    keys.push(left)
  }
  if (isEmptyPiece(p)(right)) {
    keys.push(right)
  }
  return keys
}

export const getValidMoves =
  (p: Pieces) =>
  (k: Key): Key[] =>
    [...canJump(p)(k), ...canMove(p)(k)] as Key[]
