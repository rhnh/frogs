import {renderSquare} from "./render"
import type {State} from "./types"
import {
  Box,
  getElementByKey,
  getKeyFromPosition,
  getPositionFromBound,
  id,
  swithTurn,
} from "./utils"

export const selectEvent = (state: State): State => {
  const {board} = state
  board.addEventListener("pointerdown", (e) => {
    const {clientX: x, clientY: y} = e
    const key = getKeyFromPosition(getPositionFromBound(state)([x, y]))
    const el = getElementByKey(state)(key)
    console.log(state.turn, el?.dataset.value)
    if (el?.dataset.value !== state.turn) return
    if (!el) {
      return
    }
    state.drag = {
      key,
      el,
      isDragging: true,
    }
  })
  return state
}

export const moveEvent = (state: State): State => {
  const {board} = state
  board.addEventListener("pointermove", (e) => {
    const {clientX: x, clientY: y} = e
    if (state.drag && state.drag.el && state.drag.isDragging) {
      state.drag.el.style.zIndex = "100000"
      state.drag.el.style.position = "absolute"
      state.drag.el.style.transform = `translate(${x - state.bounds().width / 8 / 2}px,${y - state.bounds().height / 16}px)`
    }
  })
  return state
}

export const upEvent = (state: State): State => {
  const {board} = state
  board.addEventListener("pointerup", (e) => {
    const {clientX: x, clientY: y} = e
    const key = getKeyFromPosition(getPositionFromBound(state)([x, y]))
    const target = getElementByKey(state)(key)

    if (
      state.drag &&
      state.drag.el &&
      state.drag.isDragging &&
      target &&
      state.drag.key &&
      state.pieces.get(state.drag.key)
    ) {
      if (target.dataset.value !== "square") {
        state.drag.el.style.zIndex = "unset"
        state.drag.el.style.position = "unset"
        state.drag.el.style.transform = `unset`
        state.drag.isDragging = false
        state.drag = undefined
        return
      }
      state.pieces.set(key, state.pieces.get(state.drag.key)!!)
      state.pieces.set(state.drag.key, "square")
      state.drag.el.style.zIndex = "unset"
      state.drag.el.style.position = "unset"
      state.drag.el.style.transform = `unset`
      state.drag.isDragging = false
      state.drag = undefined
      console.log(state.turn)
      state.turn = swithTurn(state.turn)
      console.log(state.turn)
      renderSquare(state)
    }
  })
  return state
}

export const events = (state: State): State =>
  Box(state).map(selectEvent).map(moveEvent).map(upEvent).fold(id)
