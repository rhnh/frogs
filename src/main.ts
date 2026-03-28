import {render} from "./render"
import type {Pieces} from "./types"
import "./style.css"
import type {State} from "./types"
import {memo} from "./utils"
import {events} from "./events"

const init = (): Pieces => {
  const pieces: Pieces = new Map()
  pieces.set("a1", "white")
  pieces.set("b1", "white")
  pieces.set("c1", "white")
  pieces.set("d1", "white")

  pieces.set("a2", "white")
  pieces.set("b2", "white")
  pieces.set("c2", "white")
  pieces.set("d2", "white")

  pieces.set("a3", "white")
  pieces.set("b3", "white")
  pieces.set("c3", "white")
  pieces.set("d3", "white")

  pieces.set("a4", "white")
  pieces.set("b4", "white")
  pieces.set("c4", "white")
  pieces.set("d4", "white")

  pieces.set("h8", "black")
  pieces.set("g8", "black")
  pieces.set("e8", "black")
  pieces.set("f8", "black")

  pieces.set("h7", "black")
  pieces.set("g7", "black")
  pieces.set("e7", "black")
  pieces.set("f7", "black")

  pieces.set("h6", "black")
  pieces.set("g6", "black")
  pieces.set("e6", "black")
  pieces.set("f6", "black")

  pieces.set("h5", "black")
  pieces.set("g5", "black")
  pieces.set("e5", "black")
  pieces.set("f5", "black")

  pieces.set("e1", "square")
  pieces.set("f1", "square")
  pieces.set("g1", "square")
  pieces.set("h1", "square")

  pieces.set("e2", "square")
  pieces.set("f2", "square")
  pieces.set("g2", "square")
  pieces.set("h2", "square")

  pieces.set("e3", "square")
  pieces.set("f3", "square")
  pieces.set("g3", "square")
  pieces.set("h3", "square")

  pieces.set("e4", "square")
  pieces.set("f4", "square")
  pieces.set("g4", "square")
  pieces.set("h4", "square")

  pieces.set("a5", "square")
  pieces.set("b5", "square")
  pieces.set("c5", "square")
  pieces.set("d5", "square")

  pieces.set("a6", "square")
  pieces.set("b6", "square")
  pieces.set("c6", "square")
  pieces.set("d6", "square")

  pieces.set("a7", "square")
  pieces.set("b7", "square")
  pieces.set("c7", "square")
  pieces.set("d7", "square")

  pieces.set("a8", "square")
  pieces.set("b8", "square")
  pieces.set("c8", "square")
  pieces.set("d8", "square")

  return pieces
}
const container = document.getElementById("app")
if (!container) {
  throw new Error("oops not container found")
}
const bounds = memo(() => container.getBoundingClientRect())
const defaultState: State = {
  container,
  gameState: "init",
  board: document.createElement("board"),
  pieces: init(),
  bounds,
  turn: "black",
}

render(defaultState).map(events)
