import { doesTreeExist } from './does-tree-exist';
import { TreeLocations } from './models';

export function rotatedSquareCounter(
  treeLocations: TreeLocations[],
  dimensions: { height: number; width: number },
): number {
  // we are only interested in finding the top left to top right
  // top left: most up-ness followed by most left
  // top right: most up followed by most right

  // plan is go point by point, defining wedges: top left diagonal to relative bottom right
  // So: all points with y < currPoint.y and x > currpoint.x .
  // (to narrow have a cut off for when a top right would create an off the map square)

  let foundSquares = 0;

  for (let currentIndex = 0; currentIndex < treeLocations.length; currentIndex++) {
    const topLeft = treeLocations[currentIndex];

    const currentWedge: TreeLocations[] = getWedge(treeLocations, currentIndex);

    for (let wedgeIndex = 0; wedgeIndex < currentWedge.length; wedgeIndex++) {
      const topRight = currentWedge[wedgeIndex];

      const manhattanSideLength = {
        xDelta: topRight.x - topLeft.x,
        yDelta: topRight.y - topLeft.y,
      };

      const blxVertix = topLeft.x - manhattanSideLength.yDelta;
      const blyVertix = topLeft.y + manhattanSideLength.xDelta;
      const brxVertix = topRight.x - manhattanSideLength.yDelta;
      const bryVertix = topRight.y + manhattanSideLength.xDelta;

      if (
        blxVertix < 0 ||
        blyVertix >= dimensions.height ||
        brxVertix >= dimensions.width ||
        bryVertix >= dimensions.height
      ) {
        continue;
      }

      const bottomLeftTarget: TreeLocations = {
        x: blxVertix,
        y: blyVertix,
      };
      if (!doesTreeExist(treeLocations, currentIndex, bottomLeftTarget)) {
        continue;
      }

      const bottomRightTarget: TreeLocations = {
        x: brxVertix,
        y: bryVertix,
      };
      if (!doesTreeExist(treeLocations, currentIndex, bottomRightTarget)) {
        continue;
      }

      foundSquares++;
    }
  }

  return foundSquares;
}

function getWedge(treeLocations: TreeLocations[], startingIndex: number): TreeLocations[] {
  const topLeft = treeLocations[startingIndex];

  const wedge = [];

  for (let i = startingIndex + 1; i < treeLocations.length; i++) {
    const testTree = treeLocations[i];
    if (testTree.y >= topLeft.y && testTree.x > topLeft.x) {
      wedge.push(testTree);
    }
  }

  return wedge;
}
