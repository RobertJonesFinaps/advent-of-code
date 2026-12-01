// the most common IDs

import { readDataFromDom } from "utils/read-data-from-dom";
import { orderIdsOnFrequency } from "./order-ids-on-frequency";

const dataString: string = readDataFromDom();
const dataArray: string[] = dataString.split("\n");

const sortedCounts: string[] = orderIdsOnFrequency(dataArray);
const result: number = Number(sortedCounts[0]) * Number(sortedCounts[1]) * Number(sortedCounts[2]);

console.log(result)