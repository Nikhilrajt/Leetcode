/**
 * @param {number} num
 * @return {number}
 */
var countDigits = function(num) {
    let count = 0;
    let original = num;
    while(num > 0){
        let last = num % 10;
        if(original % last === 0 && last !== 0){
           count++;
        }
        num = Math.floor(num / 10);
    }
    return count;
};