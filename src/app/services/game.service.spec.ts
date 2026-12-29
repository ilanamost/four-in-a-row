import { TestBed } from '@angular/core/testing'
import { Cell } from '../models/cell.model'
import { Player } from '../models/player.model'
import { GameService } from './game.service'

describe('GameService', (): void => {
  let service: GameService

  // plays the columns in turn, each checker falling to the lowest free row
  function play(...columns: number[]): void {
    columns.forEach((column: number): void => {
      const move = service.possibleMoves().find((cell: { column: number }): boolean => cell.column === column)
      if (move) service.makeMove(move)
    })
  }

  const scores = (): number[] => service.players().map((player: Player): number => player.score)
  const filledCells = (): number => service.board().flat().filter((cell: Cell): boolean => cell.color !== '').length

  beforeEach((): void => {
    service = TestBed.inject(GameService)
  })

  it('starts with an empty board where only the bottom row can be played', (): void => {
    expect(filledCells()).toBe(0)
    expect(service.possibleMoves().map((move: { row: number }): number => move.row)).toEqual(Array(7).fill(5))
  })

  it('alternates between red and blue', (): void => {
    play(0, 0)

    expect(service.board()[5][0].color).toBe('red')
    expect(service.board()[4][0].color).toBe('blue')
  })

  it('ignores a move on a cell that cannot be played', (): void => {
    service.makeMove({ row: 0, column: 0 })

    expect(filledCells()).toBe(0)
  })

  it('gives the winner 5 points and ends the game', (): void => {
    play(0, 1, 0, 1, 0, 1, 0)

    expect(service.winner()?.color).toBe('red')
    expect(scores()).toEqual([5, 0])
    expect(service.isOver()).toBe(true)

    play(2)

    expect(filledCells()).toBe(7)
  })

  it('ends in a tie when the board fills up without a winner', (): void => {
    for (const [first, second] of [[0, 2], [1, 3], [4, 6]]) {
      play(first, second, second, first, first, second, second, first, first, second, second, first)
    }
    play(5, 5, 5, 5, 5, 5)

    expect(filledCells()).toBe(42)
    expect(service.isOver()).toBe(true)
    expect(service.winner()).toBeNull()
  })

  it('clears the board but keeps the scores on reset', (): void => {
    play(0, 1, 0, 1, 0, 1, 0)
    service.resetGame()

    expect(filledCells()).toBe(0)
    expect(service.isOver()).toBe(false)
    expect(service.winner()).toBeNull()
    expect(scores()).toEqual([5, 0])
  })
})
