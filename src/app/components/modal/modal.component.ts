import { Component, input, output } from '@angular/core'
import { Player } from '../../models/player.model'

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent {
  readonly winner = input.required<Player | null>()
  readonly playAgain = output<void>()
  readonly cancelled = output<void>()

  onConfirm(): void {
    this.playAgain.emit()
  }

  onCancel(): void {
    this.cancelled.emit()
  }
}
