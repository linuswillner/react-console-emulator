export default (commands, commandName, matchCaseInsensitive) => {
  /* istanbul ignore next: Covered by interactivity tests */
  if (matchCaseInsensitive) {
    const lowerCommandName = commandName.toLowerCase()
    for (const command of Object.keys(commands)) {
      if (command.toLowerCase() === lowerCommandName) {
        return {
          exists: true,
          command: command
          // Have to return the defined and existing command name that matched here, otherwise the executor won't know which one it is
        }
      }
    }

    // Command not found
    return {
      exists: false,
      command: null
    }
  } else {
    return {
      exists: commandName in commands,
      command: commandName
    }
  }
}
