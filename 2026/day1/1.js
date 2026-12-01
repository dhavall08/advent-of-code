const fs = require("fs");
const path = require("path");

const input = fs.readFileSync(path.resolve(__dirname, "./input.txt"), "utf-8");

const output = getOutput(input.split(/\r?\n/));
console.log("Answer:", output);

function getOutput(data) {
  const count = {};

  data.forEach((d) => {
    count[d] = count[d] ? count[d] + 1 : 1;
  });

  const sorted = Object.entries(count).sort((a, b) => a[1] - b[1]);
  return Number(sorted[0][0]) * Number(sorted[1][0]) * Number(sorted[2][0]);
}
