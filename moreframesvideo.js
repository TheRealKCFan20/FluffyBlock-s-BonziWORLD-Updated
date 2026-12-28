login()
setTimeout(() => {
socket.emit("command", {list: ["name", "TheRealKCFan20"]});
socket.emit("command", {list: ["color", "blue"]});
socket.emit("command", {list: ["pitch", "50"]});
socket.emit("command", {list: ["speed", "150"]});
socket.emit("command", {list: ["video", "https://file.garden/afEqgkDycVrE3BNQ/moreframes.mp4"]});
} ,2500);