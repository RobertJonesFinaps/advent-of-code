import { TreeLocations } from './models';

export function treeLocator(mapArray: string[]): TreeLocations[] {

  const treeLocations: TreeLocations[] = [];
  for (let y = 0; y < mapArray.length; y++) {
    const currentRow = mapArray[y];
    const rowLength = currentRow.length;

    for (let x = 0; x < rowLength; x++) {
      const currentCharacter = currentRow[x];

      if (currentCharacter === '#') {
        treeLocations.push({ x, y });
      }
    }
  }

  return treeLocations;
}
