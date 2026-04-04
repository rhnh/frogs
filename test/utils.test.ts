import {expect, test, describe} from "vitest"
import {canMove} from "../src/utils"
import type {Pieces} from "../src/types"

describe("getMoves", () => {
  test("getAllPossible firstMoves", () => {
    const pieces: Pieces = new Map()
    pieces.set("a1", "black")
    pieces.set("a2", "square")
    pieces.set("a3", "square")
    pieces.set("a4", "square")
    pieces.set("a5", "black")
    pieces.set("a6", "square")
    pieces.set("a7", "black")
    pieces.set("a8", "square")
    expect(canMove(pieces)("a1")).toEqual(["a2"])
    expect(canMove(pieces)("c1")).toEqual([])
    expect(canMove(pieces)("a3")).toEqual([])
  })
})
