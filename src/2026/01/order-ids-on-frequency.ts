/**
 * 
 * @param dataArray a list of ids
 * @returns a sorted list of ids based on 
 */
export function orderIdsOnFrequency(dataArray: string[]) {
    const counts: Record<string, number> = {}
    dataArray.forEach(x => {
        if (!x) return;
        counts[x] = (counts[x] ?? 0) + 1
    })

    const sortedCounts: string[] = Object.keys(counts)
        .sort((a, b) => -(counts[a] - counts[b]));
    return sortedCounts;
}
