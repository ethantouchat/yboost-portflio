const fs = require("node:fs");
const path = require("node:path");

const sourcePath = path.join(__dirname, "style.css");
const outputPath = path.join(__dirname, "style.min.css");
const source = fs.readFileSync(sourcePath, "utf8");
const minified = source
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([{}:;,])\s*/g, "$1")
  .trim();

fs.writeFileSync(outputPath, `${minified}\n`, "utf8");
