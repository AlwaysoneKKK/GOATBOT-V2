
const { spawn } = require("child_process");

console.log("================================");
console.log("YVETTE STARTING...");
console.log("Node version:", process.version);
console.log("Working directory:", __dirname);
console.log("================================");

function startProject() {
    console.log("Launching Goat.js...");

    const child = spawn("node", ["Goat.js"], {
        cwd: __dirname,
        stdio: "inherit",
        shell: false
    });

    child.on("error", (err) => {
        console.error("START ERROR:", err);
    });

    child.on("close", (code) => {
        console.log("Goat.js exited with code:", code);
        console.log("Restarting in 3 seconds...");

        setTimeout(startProject, 3000);
    });
}

startProject();
