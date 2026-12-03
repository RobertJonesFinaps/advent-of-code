export function rearrangeWaypoints(instructions: string): string {
  const instructionArray = instructions.split('');

  const divisionOfLabour = countCharacters(instructionArray);

  //order is rvbgyo
  let finalString: string = '';
  for (const character of 'rvbgyo') {
    const numberOfAppearances: number = divisionOfLabour[character];

    if (numberOfAppearances) {
      finalString += character.repeat(numberOfAppearances);
    }
  }
  return finalString;
}

export function countCharacters(characterArray: string[]): Record<string, number> {
  const tracker: Record<string, number> = {};
  characterArray.forEach((currentCharacter) => {
    tracker[currentCharacter] = (tracker[currentCharacter] ?? 0) + 1;
  });

  return tracker;
}
