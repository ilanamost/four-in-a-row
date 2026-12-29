import { Injectable } from '@angular/core'
import { Board } from '../models/cell.model'
import { Position } from '../models/move.model'

const WIN_LENGTH = 4

// horizontal, vertical, down-right diagonal, up-right diagonal
const DIRECTIONS: readonly Position[] = [
  { row: 0, column: 1 },
  { row: 1, column: 0 },
  { row: 1, column: 1 },
  { row: -1, column: 1 }
]

@Injectable({ providedIn: 'root' })
export class VictoryService {
  // the cells that win through the last move, empty when the move does not win
  findWinningCells(board: Board, lastMove: Position): Position[] {
    return DIRECTIONS.flatMap((direction: Position): Position[] =>
      this.findWinInDirection(board, lastMove, direction)
    )
  }

  private findWinInDirection(board: Board, lastMove: Position, direction: Position): Position[] {
    const color = board[lastMove.row][lastMove.column].color
    let line: Position[] = []

    for (let offset = 1 - WIN_LENGTH; offset < WIN_LENGTH; offset++) {
      const row = lastMove.row + offset * direction.row
      const column = lastMove.column + offset * direction.column

      if (color !== '' && board[row]?.[column]?.color === color) {
        line.push({ row, column })
        if (line.length === WIN_LENGTH) return line
      } else {
        line = []
      }
    }

    return []
  }
}
