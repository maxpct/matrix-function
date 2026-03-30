function sumMatrices(a, b) {
    let result = [];

    for (let i = 0; i < a.length; i++) {
        result[i] = [];
        for (let j = 0; j < a[i].length; j++) {
            result[i][j] = a[i][j] + b[i][j];
        }
    }

    return result;
}

console.log(sumMatrices([[1,2],[3,4]], [[5,6],[7,8]]));