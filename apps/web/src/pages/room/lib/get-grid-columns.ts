import { GRID_COLUMNS, MAX_COLUMNS } from '../model/room-grid.const';

export const getGridColumns = (count: number): number => {
  const columns = GRID_COLUMNS[count];

  return columns ?? MAX_COLUMNS;
};
