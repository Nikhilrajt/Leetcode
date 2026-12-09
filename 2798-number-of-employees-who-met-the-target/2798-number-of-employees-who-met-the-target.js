/**
 * @param {number[]} hours
 * @param {number} target
 * @return {number}
 */
var numberOfEmployeesWhoMetTarget = function(hours, target) {
let result = hours.filter((hour) => hour >= target);
return result.length;
    
};