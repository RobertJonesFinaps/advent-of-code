import { TreeLocations } from './models';

export function squareCounter(treeLocations: TreeLocations[]): number {
  let currentRowIndex = 0;
  let y = 0;
  let foundSquares = 0;
  while (currentRowIndex < treeLocations.length) {
    // the order will always be sorted by y, so we need to find all the trees on the same row
    const nextRowIndex = findNextIndex(treeLocations, currentRowIndex, y);

    if (nextRowIndex === -1) {
      // no next row
      break;
    }

    const currentRow: TreeLocations[] = treeLocations.slice(currentRowIndex, nextRowIndex);
    const currentRowLength = currentRow.length;

    for (let i = 0; i < currentRowLength - 1; i++) {
      const topLeft = currentRow[i];
      for (let j = i + 1; j < currentRowLength; j++) {
        const topRight = currentRow[j];
        const sideLength = topRight.x - topLeft.x;

        const bottomLeftTarget: TreeLocations = { x: topLeft.x, y: topLeft.y + sideLength };
        if (!findTree(treeLocations, currentRowIndex, bottomLeftTarget)) {
          continue;
        }

        const bottomRightTarget: TreeLocations = { x: topRight.x, y: topRight.y + sideLength };
        if (!findTree(treeLocations, currentRowIndex, bottomRightTarget)) {
          continue;
        }

        foundSquares++;
      }
    }

    y++;
    currentRowIndex = nextRowIndex;
  }

  return foundSquares;
}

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

function findTree(
  treeLocations: TreeLocations[],
  currentIndex: number, // don't look before this
  target: TreeLocations,
): boolean {
  for (let i = currentIndex; i < treeLocations.length; i++) {
    const currentTree = treeLocations[i];
    if (currentTree.y > target.y) break;

    if (currentTree.x === target.x && currentTree.y === target.y) {
      return true;
    }
  }
  return false;
}
