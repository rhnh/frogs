import type {State} from "./types"
import {Box, isEmpty, keyToPosition} from "./utils"

export const renderBase = (state: State): State => {
  if (!state || isEmpty(state)) {
    throw new Error("Invalid state")
  }
  let container
  if (!state.container) {
    container = document.getElementById("app")
    if (!container) {
      throw new Error("oops no id found")
    }
    state.container = container
  }
  state.container?.appendChild(state.board)
  return state
}

export const renderBoard = (state: State): State => {
  const {board} = state
  board.style.gridTemplateColumns = `repeat(8, 1fr)`
  board.style.gridTemplateRows = `repeat(8, 1fr)`
  board.style.width = `100%`
  board.style.height = `100%`
  return state
}

export const renderSquare = (state: State): State => {
  const {pieces, board, bounds} = state
  board.innerHTML = ""
  requestAnimationFrame(() => {
    for (const [k, v] of pieces) {
      const piece = document.createElement("div") as unknown as HTMLImageElement
      piece.dataset.key = `${k}`
      piece.dataset.value = `${v}`

      const width = `${bounds().width / 8}px`
      const height = width

      const p = keyToPosition(k)
      piece.style.gridColumn = `${p[0]}`
      piece.style.gridRow = `${p[1]}`
      if (v == "black") {
        piece.style.transform = `scaleY(1)`
        piece.classList.add("black")
      } else if (v === "white") {
        piece.style.transform = `scaleY(-1)`
        piece.classList.add("white")
      } else {
        piece.classList.add("square")
      }

      piece.style.width = width
      piece.style.height = height
      board.appendChild(piece)
    }
  })
  return state
}

export const render = (state: State) =>
  Box<State>(state).map(renderBase).map(renderBoard).map(renderSquare)
