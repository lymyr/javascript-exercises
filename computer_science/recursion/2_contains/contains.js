const contains = function(input, findVal) {
    if (input === findVal || Object.is(input, findVal)) 
        return true
    if (typeof input == "object" && input != null) {
        if (!Array.isArray(input))
            input = Object.values(input)
        
        for (let i = 0; i < input.length; i++) {
            let lol = contains(input[i], findVal) 
            if (lol == true)
                return true
        }
        return false
    }
};
  
// Do not edit below this line
module.exports = contains;
