import { VictoryService } from './victory.service'
import { Board, Cell } from '../models/cell.model'
import { Position } from '../models/move.model'

const ROWS = 6
const COLUMNS = 7

function createBoard(redCells: Position[]): Board {
  const board: Board = Array.from({ length: ROWS }, (_: unknown, row: number): Cell[] =>
    Array.from({ length: COLUMNS }, (__: unknown, column: number): Cell => ({ row, column, color: '' }))
  )
  redCells.forEach(({ row, column }: Position): void => {
    board[row][column].color = 'red'
  })
  return board
}

// every line of four cells on the board that goes in the given direction
function getLines(rowStep: number, columnStep: number): Position[][] {
  const lines: Position[][] = []

  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const line = [0, 1, 2, 3].map((i: number): Position => ({ row: row + i * rowStep, column: column + i * columnStep }))
      const isOnBoard = line.every(
        (cell: Position): boolean => cell.row >= 0 && cell.row < ROWS && cell.column >= 0 && cell.column < COLUMNS
      )
      if (isOnBoard) lines.push(line)
    }
  }

  return lines
}

describe('VictoryService', (): void => {
  const service = new VictoryService()

  const directions = [
    { name: 'horizontal', rowStep: 0, columnStep: 1 },
    { name: 'vertical', rowStep: 1, columnStep: 0 },
    { name: 'down-right diagonal', rowStep: 1, columnStep: 1 },
    { name: 'up-right diagonal', rowStep: -1, columnStep: 1 }
  ]

  directions.forEach(({ name, rowStep, columnStep }: (typeof directions)[number]): void => {
    it(`detects every ${name} win, whichever piece is placed last`, (): void => {
      getLines(rowStep, columnStep).forEach((line: Position[]): void => {
        line.forEach((lastMove: Position): void => {
          const winningCells = service.findWinningCells(createBoard(line), lastMove)

          expect(winningCells).toHaveLength(4)
          expect(winningCells).toEqual(expect.arrayContaining(line))
        })
      })
    })

    it(`does not count three ${name} pieces as a win`, (): void => {
      getLines(rowStep, columnStep).forEach((line: Position[]): void => {
        const three = line.slice(0, 3)

        expect(service.findWinningCells(createBoard(three), three[2])).toEqual([])
      })
    })
  })

  it('reports the cells of every direction that wins', (): void => {
    const row = [0, 1, 2, 3].map((column: number): Position => ({ row: 5, column }))
    const column = [2, 3, 4].map((r: number): Position => ({ row: r, column: 0 }))

    expect(service.findWinningCells(createBoard([...row, ...column]), { row: 5, column: 0 })).toHaveLength(8)
  })
})
