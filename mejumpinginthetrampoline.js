login()
socket.emit("command", {list: ["name", "TheRealKCFan20"]});
socket.emit("command", {list: ["color", "blue"]});
socket.emit("command", {list: ["pitch", "50"]});
socket.emit("command", {list: ["speed", "150"]});
socket.emit('talk', {text: 'Guys! Look at me! I\'m jumping in the trampoline!'});
setTimeout(() => {
socket.emit("command", {list: ["video", "https://file.garden/afEqgkDycVrE3BNQ/frames.mp4"]});
} ,2500);
