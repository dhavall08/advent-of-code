const fs = require("fs");
const path = require("path");

const input = fs
  .readFileSync(path.resolve(__dirname, "./input.txt"), "utf-8")
  .split("");

let colorOrder = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };

const ranks = {
  r: 1,
  v: 2,
  b: 3,
  g: 4,
  y: 5,
  o: 6,
};

const findLongDistance = (instructions) => {
  const count = {};
  // get all r, then all v, b, g, y, o
  instructions.forEach((i) => {
    count[i] = count[i] ? count[i] + 1 : 1;
  });

  const sortedData = Object.fromEntries(
    Object.entries(count).sort(([keyA], [keyB]) => {
      const rankA = ranks[keyA] ?? Infinity;
      const rankB = ranks[keyB] ?? Infinity;
      return rankA - rankB;
    }),
  );

  const newInstructions = Object.entries(sortedData).flatMap(([color, count]) =>
    Array.from({ length: count }, () => color),
  );

  return newInstructions;
};

const getOutput = (instructions) => {
  let distance = 0;
  let currentPos = 0;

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
};

const newInput = findLongDistance(input);
const output = getOutput(newInput);

console.log("Answer:", output);
