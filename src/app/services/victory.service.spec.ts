import { VictoryService } from './victory.service'
import { Board } from '../models/board.model'
import { Cell } from '../models/cell.model'

const ROWS = 6
const COLS = 7

function createBoard(redCells: number[][]) {
  const cells = Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLS }, (__, column) => new Cell(row, column, ''))
  )
  redCells.forEach(([row, column]) => cells[row][column].color = 'red')
  return new Board(cells, ROWS, COLS)
}

// every line of four cells on the board that goes in the given direction
function getLines(rowStep: number, colStep: number) {
  const lines: number[][][] = []
  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLS; column++) {
      const line = [0, 1, 2, 3].map(i => [row + i * rowStep, column + i * colStep])
      if (line.every(([r, c]) => r >= 0 && r < ROWS && c >= 0 && c < COLS)) lines.push(line)
    }
  }
  return lines
}

describe('VictoryService', () => {
  const directions = [
    { name: 'horizontal', rowStep: 0, colStep: 1 },
    { name: 'vertical', rowStep: 1, colStep: 0 },
    { name: 'down-right diagonal', rowStep: 1, colStep: 1 },
    { name: 'up-right diagonal', rowStep: -1, colStep: 1 }
  ]

  directions.forEach(({ name, rowStep, colStep }) => {
    it(`detects every ${name} win, whichever piece is placed last`, () => {
      const missed: string[] = []

      getLines(rowStep, colStep).forEach(line => {
        line.forEach(([row, column]) => {
          const isVictory = new VictoryService().hasGameEndedInVictory(createBoard(line), { row, column })
          if (!isVictory) missed.push(`${JSON.stringify(line)} last ${row},${column}`)
        })
      })

      expect(missed.length).toBe(0, missed[0])
    })

    it(`does not count three ${name} pieces as a win`, () => {
      getLines(rowStep, colStep).forEach(line => {
        const three = line.slice(0, 3)
        const [row, column] = three[2]
        expect(new VictoryService().hasGameEndedInVictory(createBoard(three), { row, column })).toBe(false)
      })
    })
  })

  it('reports the four winning cells', () => {
    const service = new VictoryService()
    const winningCells = [[0, 0], [1, 1], [2, 2], [3, 3]]
    let reported: number[][]
    service.playerWon.subscribe(cells => reported = cells)

    service.hasGameEndedInVictory(createBoard(winningCells), { row: 1, column: 1 })

    expect(reported).toEqual(winningCells)
  })
})
