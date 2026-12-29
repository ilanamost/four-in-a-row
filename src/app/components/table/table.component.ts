import { Component, computed, input, output, Signal } from '@angular/core'
import { Board } from '../../models/cell.model'
import { Position } from '../../models/move.model'

const toKey = ({ row, column }: Position): string => `${row},${column}`

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  readonly board = input.required<Board>()
  readonly possibleMoves = input.required<Position[]>()
  readonly winningCells = input.required<Position[]>()
  readonly isGameOver = input.required<boolean>()
  readonly cellClick = output<Position>()

  private readonly possibleKeys: Signal<Set<string>> = computed(
    (): Set<string> => new Set(this.possibleMoves().map(toKey))
  )

  private readonly winningKeys: Signal<Set<string>> = computed(
    (): Set<string> => new Set(this.winningCells().map(toKey))
  )

  isHighlighted(position: Position): boolean {
    return !this.isGameOver() && this.possibleKeys().has(toKey(position))
  }

  // after a win everything but the winning checkers is faded
  isFaded(position: Position): boolean {
    return this.winningKeys().size > 0 && !this.winningKeys().has(toKey(position))
  }

  // start position of the drop animation, relative to the checker height
  getDropOffset(row: number): string {
    return `${-100 * (row + 1.5)}%`
  }

  onCellClick({ row, column }: Position): void {
    this.cellClick.emit({ row, column })
  }
}
