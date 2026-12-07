/**
 * @param {number} num
 * @return {number}
 */
var numberOfSteps = function (num) {
    let Count = 0;
    for (let i = num; i > 0;) {
        if (i % 2 === 0) {
            i /= 2;
        }
        else {
            i -= 1;
        }
        Count++;
    }
    return Count;
};