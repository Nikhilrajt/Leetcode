/**
 * @param {string} command
 * @return {string}
 */
var interpret = function(command) {
    let newCommand = command.replaceAll("()","o");
    newCommand = newCommand.replaceAll("(al)","al")
    return newCommand;
};