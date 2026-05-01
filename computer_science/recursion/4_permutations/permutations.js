const permutations = function(inputArr) {
    if (inputArr.length <= 1) {
        return [inputArr]
    }
    else {
        const permArrs = []
        for (let i = 0; i < inputArr.length; i++) {
            let startArr = [inputArr[i]]
            const filteredArr = inputArr.filter((el) => el != startArr[0])
            const permutated = permutations(filteredArr)
            for (const p of permutated) {
                permArrs.push(startArr.concat(p));
            }
        }
        return permArrs
    }
};

// Do not edit below this line
module.exports = permutations;
