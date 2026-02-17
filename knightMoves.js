import { possibleMovesArrayInit } from "./possibleMovesArrayInit.js";

const areArraysEqual = (arr1, arr2) => {
    return arr1.every((value, index) => value === arr2[index]);
}

const knightMoves = (start, target) => {
    let visited = new Set([]);
    let queue = [[start]];

    if (areArraysEqual(start, target)) return '0 steps are needed';

    const coordToString = (coord) => `${coord[0]}, ${coord[1]}`;

    const checkQueue = (currentLevelQueue) => {
        // base case
        if (currentLevelQueue.length === 0) {
            return null;
        }

        let nextLevelQueue = [];

        for (let i = 0; i < currentLevelQueue.length; i++) {

            let current = currentLevelQueue[i];
            const currentCoordinate = current[current.length - 1];

            // continue if visited
            const currentCoordKey = coordToString(currentCoordinate);
            if (visited.has(currentCoordKey)) {
                continue;
            }
            visited.add(currentCoordKey);

            // if found break out function and return path
            const possibleNextMoves = possibleMovesArrayInit(currentCoordinate);
            if (possibleNextMoves.some(arr => areArraysEqual(arr, target))) {
                return [...current, target];
            }

            // add array with path and possible moves to queue
            for (const nextMove of possibleNextMoves) {
                const nextCoordKey = coordToString(nextMove);
                if (!visited.has(nextCoordKey)) {
                    const newPath = [...current, nextMove];
                    nextLevelQueue.push(newPath);
                }
            }
        }
        return checkQueue(nextLevelQueue);
    }

    let path = checkQueue(queue);
    
    // printing the output
    if (path !== null) {
        console.log(`You made it in ${path.length} moves! Here's your path: `);
        for (const arr of path) {
            console.log(arr);
        }
    } else {
        console.log('The coordinate does not exist in the chessboard!')
    }
}

export { knightMoves, areArraysEqual };