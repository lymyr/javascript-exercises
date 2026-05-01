const totalIntegers = function(input, total=0, hasPassed=false) {  
  if (Array.isArray(input)) {
    for (let i = 0; i < input.length; i++) {
        total = totalIntegers(input[i], total, true)
    }
    return total
  }
  else if (typeof input == "object" && input != null && input != undefined) {
    const values = Object.values(input)
    total = totalIntegers(values, total, true)
    return total
  }

  if (Number.isInteger(input) && hasPassed)
    return total+1
  else if (hasPassed)
    return total
};
  
// Do not edit below this line
module.exports = totalIntegers;
