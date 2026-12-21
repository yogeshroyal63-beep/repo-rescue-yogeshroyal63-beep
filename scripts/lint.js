const fs = require("fs");
const path = require("path");

const ignoredDirectories = new Set(["node_modules", "dist", ".git"]);
const sourceDirectories = ["src", "tests", "scripts"];
let failed = false;

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) walk(path.join(directory, entry.name));
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      const file = path.join(directory, entry.name);
      const source = fs.readFileSync(file, "utf8");
      if (!source.endsWith("\n")) {
        console.error(`${file}: missing final newline`);
        failed = true;
      }
    }
  }
}

JSON.parse(fs.readFileSync(".eslintrc.json", "utf8"));
for (const directory of sourceDirectories) walk(directory);

if (failed) process.exit(1);
console.log("lint config and source files ok");
