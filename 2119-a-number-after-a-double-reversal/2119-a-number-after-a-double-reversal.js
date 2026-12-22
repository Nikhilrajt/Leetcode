/**
 * @param {number} num
 * @return {boolean}
 */
var isSameAfterReversals = function(num) {
    let str = num.toString();
    let splitted = str.split("")
    let reversed = splitted.reverse();
    let numbered = Number(reversed.join(""));
    let stringed = numbered.toString();
    let rereversed = Number(stringed.split("").reverse().join(""));
    let value = false;
    if(Number(rereversed) === num){
        value = true;
    }
    else{
        value = false;
    }
    return value;
};