import { TreeLocations } from './models';

export function findNextIndex(
  treeLocations: TreeLocations[],
  currentIndex: number,
  currentYValue: number,
): number {
  let nextRowIndex = -1;
  for (let j = currentIndex; j < treeLocations.length; j++) {
    const yValueToCheck = treeLocations[j].y;
    if (yValueToCheck > currentYValue) {
      nextRowIndex = j;
      break;
    }
  }
  return nextRowIndex;
}
