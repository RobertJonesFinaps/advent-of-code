// the most common IDs

import { readDataFromDom } from "utils/read-data-from-dom";
import { orderIdsOnFrequency } from "./order-ids-on-frequency";

const dataString: string = readDataFromDom();
const dataArray: string[] = dataString.split("\n");

const sortedCounts: string[] = orderIdsOnFrequency(dataArray);
const lengthOfArray: number = sortedCounts.length;
const result: number = Number(sortedCounts[lengthOfArray - 1]) *
    Number(sortedCounts[lengthOfArray - 2]) *
    Number(sortedCounts[lengthOfArray - 3]);

console.log(result)