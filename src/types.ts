export const ranks = ["1", "2", "3", "4", "5", "6", "7", "8"] as const
export const files = ["a", "b", "c", "d", "e", "f", "g", "h"] as const

export type Rank = (typeof ranks)[number]

export type File = (typeof files)[number]

export type Color = "white" | "black" | "square"

export type Key = `${File}${Rank}`

export type Position = [number, number]

export type GameState = "init" | "playing" | "paused" | "over"

export type Piece = Color

export type Pieces = Map<Key, Piece>

export interface State {
  gameState: GameState
  board: HTMLElement
  container?: HTMLElement
  pieces: Pieces
  bounds: Memo<DOMRectReadOnly>
  drag?: {
    key: Key
    el: HTMLElement
    isDragging: boolean
    possibleMoves: Key[]
  }
  turn: Color
}

export interface Memo<A> {
  (): A
  clear: () => void
}

export interface SquareElement extends HTMLElement {
  key: Key
  value: Color
}
