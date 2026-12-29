import { computed, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core'
import { Board, Cell } from '../models/cell.model'
import { Position } from '../models/move.model'
import { Player } from '../models/player.model'
import { VictoryService } from './victory.service'

export const ROWS_COUNT = 6
export const COLUMNS_COUNT = 7
const WIN_SCORE = 5

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly victoryService = inject(VictoryService)
  private readonly currentTurn: WritableSignal<number> = signal(0)
  private readonly boardState: WritableSignal<Board> = signal(this.createBoard())
  private readonly playersState: WritableSignal<Player[]> = signal<Player[]>([
    { color: 'red', score: 0 },
    { color: 'blue', score: 0 }
  ])
  private readonly winnerState: WritableSignal<Player | null> = signal<Player | null>(null)
  private readonly winningCellsState: WritableSignal<Position[]> = signal<Position[]>([])
  private readonly isOverState: WritableSignal<boolean> = signal(false)

  readonly board: Signal<Board> = this.boardState.asReadonly()
  readonly players: Signal<Player[]> = this.playersState.asReadonly()
  readonly winner: Signal<Player | null> = this.winnerState.asReadonly()
  readonly winningCells: Signal<Position[]> = this.winningCellsState.asReadonly()
  readonly isOver: Signal<boolean> = this.isOverState.asReadonly()

  // the lowest empty cell of every column that is not full
  readonly possibleMoves: Signal<Position[]> = computed((): Position[] => {
    const board = this.boardState()

    return Array.from({ length: COLUMNS_COUNT }, (_: unknown, column: number): Cell | undefined =>
      board.map((row: Cell[]): Cell => row[column]).reverse().find((cell: Cell): boolean => cell.color === '')
    ).filter((cell: Cell | undefined): cell is Cell => cell !== undefined)
  })

  makeMove({ row, column }: Position): void {
    if (!this.isMoveAllowed({ row, column })) return

    const player = this.playersState()[this.currentTurn()]
    this.boardState.update((board: Board): Board =>
      board.map((cells: Cell[]): Cell[] =>
        cells.map((cell: Cell): Cell =>
          cell.row === row && cell.column === column ? { ...cell, color: player.color } : cell
        )
      )
    )

    const winningCells = this.victoryService.findWinningCells(this.boardState(), { row, column })

    if (winningCells.length > 0) {
      this.winningCellsState.set(winningCells)
      this.addWin(player)
    } else if (this.possibleMoves().length > 0) {
      this.currentTurn.update((turn: number): number => (turn + 1) % this.playersState().length)
      return
    }

    this.isOverState.set(true)
  }

  resetGame(): void {
    this.boardState.set(this.createBoard())
    this.currentTurn.set(0)
    this.winnerState.set(null)
    this.winningCellsState.set([])
    this.isOverState.set(false)
  }

  private isMoveAllowed({ row, column }: Position): boolean {
    return !this.isOverState() && this.possibleMoves().some(
      (move: Position): boolean => move.row === row && move.column === column
    )
  }

  private addWin(player: Player): void {
    const winner: Player = { ...player, score: player.score + WIN_SCORE }

    this.playersState.update((players: Player[]): Player[] =>
      players.map((other: Player): Player => other.color === winner.color ? winner : other)
    )
    this.winnerState.set(winner)
  }

  private createBoard(): Board {
    return Array.from({ length: ROWS_COUNT }, (_: unknown, row: number): Cell[] =>
      Array.from({ length: COLUMNS_COUNT }, (__: unknown, column: number): Cell => ({ row, column, color: '' }))
    )
  }
}
