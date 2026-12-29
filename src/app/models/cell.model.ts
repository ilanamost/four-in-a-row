import { PlayerColor } from './player.model'

export type CellColor = PlayerColor | ''

export interface Cell {
  row: number
  column: number
  color: CellColor
}

export type Board = Cell[][]
