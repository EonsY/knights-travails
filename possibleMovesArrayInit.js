const possibleMovesArrayInit = (arr) => {
    let newArr = [];
    let chessBoard = 7;

    newArr = [
        [(arr[0] - 1), (arr[1] + 2)], 
        [(arr[0] + 1), (arr[1] + 2)],
        [(arr[0] + 2), (arr[1] + 1)],
        [(arr[0] + 2), (arr[1] - 1)],
        [(arr[0] + 1), (arr[1] - 2)],
        [(arr[0] - 1), (arr[1] - 2)],
        [(arr[0] - 2), (arr[1] + 1)],
        [(arr[0] - 2), (arr[1] - 1)]
    ];

    let cleanedArr = [];
    
    for (let i = 0; i < newArr.length; i++) {
        if (newArr[i][0] <= chessBoard && newArr[i][0] >= 0 && newArr[i][1] <= chessBoard && newArr[i][1] >= 0) {
            cleanedArr.push(newArr[i]);
        }
    }

    return cleanedArr;
}

export { possibleMovesArrayInit };