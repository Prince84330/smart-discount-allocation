const fs = require("fs");
const { allocateDiscounts } = require("../allocationEngine");

function runTest(inputFile, description) {
  const input = JSON.parse(fs.readFileSync(inputFile, "utf-8"));
  const output = allocateDiscounts(input);
  console.log(`\n--- ${description} ---`);
  console.log(JSON.stringify(output, null, 2));
}

// Test 1: Normal case
runTest("./test/test_data/normal.json", "Normal Case");

// Test 2: All agents with same scores
runTest("./test/test_data/all_same.json", "All-Same Scores Case");

// Test 3: Rounding edge case
runTest("./test/test_data/rounding_edge.json", "Rounding Edge Case");
