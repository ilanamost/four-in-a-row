import { Component, input } from '@angular/core'

@Component({
  selector: 'app-score-table',
  templateUrl: './score-table.component.html',
  styleUrl: './score-table.component.scss'
})
export class ScoreTableComponent {
  readonly playerOneScore = input.required<number>()
  readonly playerTwoScore = input.required<number>()
}
