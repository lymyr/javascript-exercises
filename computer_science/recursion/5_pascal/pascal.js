function getMidIndex(arr) {
    if (arr.length <= 2) {
        return 1
    }
    else
        return Math.floor(arr.length/2)
}

function getMidEl(arr) {
    if (arr.length <= 2) {
        return 1
    }
    else
        return arr[Math.floor(arr.length/2)]
}

const pascal = function(n) {
  if (n == 1) {
    return [1]
  } else if (n==2) {
    return [1, 1]
  } else {
    const sides = [1, 1]
    const prevPasc = pascal(n-1)
    let newPasc = []
    for (let i = 0; i < prevPasc.length-1; i++) {
        const newNum = prevPasc[i] + prevPasc[i+1]
        newPasc.push(newNum);
    }
    sides.splice(getMidIndex(sides), 0, ...newPasc)
    return sides
  }
};
  
// Do not edit below this line
module.exports = pascal;
