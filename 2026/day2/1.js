const fs = require("fs");
const path = require("path");

const input = fs.readFileSync(path.resolve(__dirname, "./input.txt"), "utf-8");
const output = getOutput(input.split(""));
console.log("Answer:", output);

function getOutput(instructions) {
  let distance = 0;
  let currentPos = 0;
  let colorOrder = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };

  instructions.forEach((i) => {
    if (currentPos >= colorOrder[i]) {
      let tempDistance = 6 - (currentPos - colorOrder[i]);
      distance += tempDistance;
      currentPos = colorOrder[i];
    } else {
      let tempDistance = colorOrder[i] - currentPos;
      distance += tempDistance;
      currentPos = colorOrder[i];
    }
  });

  return distance;
}
