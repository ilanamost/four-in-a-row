import { Component, effect, inject, Signal, signal, WritableSignal } from '@angular/core'
import { ModalComponent } from './components/modal/modal.component'
import { ScoreTableComponent } from './components/score-table/score-table.component'
import { TableComponent } from './components/table/table.component'
import { Position } from './models/move.model'
import { Player } from './models/player.model'
import { GameService } from './services/game.service'

// long enough for the last checker to finish falling
export const MODAL_DELAY_MS = 850

@Component({
  selector: 'app-root',
  imports: [ModalComponent, ScoreTableComponent, TableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly gameService = inject(GameService)

  readonly title = 'four-in-a-row'
  readonly isModalOpen: WritableSignal<boolean> = signal(false)
  readonly board = this.gameService.board
  readonly possibleMoves = this.gameService.possibleMoves
  readonly winningCells = this.gameService.winningCells
  readonly isGameOver: Signal<boolean> = this.gameService.isOver
  readonly players: Signal<Player[]> = this.gameService.players
  readonly winner: Signal<Player | null> = this.gameService.winner

  constructor() {
    effect((onCleanup: (cleanup: () => void) => void): void => {
      if (!this.isGameOver()) return

      const timeout = setTimeout((): void => this.isModalOpen.set(true), MODAL_DELAY_MS)
      onCleanup((): void => clearTimeout(timeout))
    })
  }

  onCellClick(position: Position): void {
    this.gameService.makeMove(position)
  }

  onPlayAgain(): void {
    this.isModalOpen.set(false)
    this.gameService.resetGame()
  }

  onCancel(): void {
    this.isModalOpen.set(false)
  }
}
