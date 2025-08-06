const fs = require("fs");

// Normalize a value between 0 and 1
function normalize(value, min, max) {
  if (max === min) return 0.5; // Avoid division by zero
  return (value - min) / (max - min);
}

// Generate justifications based on high scores
function generateJustification(agent) {
  const reasons = [];
  if (agent.performanceScore > 85) reasons.push("high performance");
  if (agent.seniorityMonths > 12) reasons.push("long-term contribution");
  if (agent.targetAchievedPercent > 80) reasons.push("strong target achievements");
  if (agent.activeClients > 10) reasons.push("managing many clients");
  return reasons.length
    ? reasons.join(" and ")
    : "balanced performance across metrics";
}

// Main allocation function
function allocateDiscounts(input, config = {}) {
  const agents = input.salesAgents;
  const kitty = input.siteKitty;

  // Extract ranges for normalization
  const metrics = ["performanceScore", "seniorityMonths", "targetAchievedPercent", "activeClients"];
  const metricRanges = {};
  for (const metric of metrics) {
    const values = agents.map((a) => a[metric]);
    metricRanges[metric] = {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  }

  // Compute weights
  const weights = agents.map((agent) => {
    const normalizedScores = metrics.map((m) =>
      normalize(agent[m], metricRanges[m].min, metricRanges[m].max)
    );
    const weight = normalizedScores.reduce((acc, score) => acc + score, 0);
    return { id: agent.id, weight, agent };
  });

  const totalWeight = weights.reduce((acc, w) => acc + w.weight, 0);

  // Allocate based on weight
  let remainingKitty = kitty;
  const allocations = weights.map(({ id, weight, agent }) => {
    let baseAmount = (weight / totalWeight) * kitty;

    // Enforce min/max config
    const min = config.minPerAgent || 0;
    const max = config.maxPerAgent || Infinity;
    const finalAmount = Math.min(Math.max(baseAmount, min), max);

    remainingKitty -= finalAmount;

    return {
      id,
      assignedDiscount: Math.round(finalAmount),
      justification: generateJustification(agent),
    };
  });

  // Adjust for rounding errors
  const totalAllocated = allocations.reduce((sum, a) => sum + a.assignedDiscount, 0);
  const diff = kitty - totalAllocated;

  if (diff !== 0 && allocations.length > 0) {
    allocations[0].assignedDiscount += diff;
  }

  return { allocations };
}

// CLI usage
if (require.main === module) {
  const inputPath = "./sampleInput.json";

  if (!fs.existsSync(inputPath)) {
    console.error("❌ ERROR: sampleInput.json not found.");
    process.exit(1);
  }

  const rawData = fs.readFileSync(inputPath, "utf-8");

  if (!rawData.trim()) {
    console.error("❌ ERROR: sampleInput.json is empty.");
    process.exit(1);
  }

  const input = JSON.parse(rawData);

  // Read config file safely
  let config = {};
  const configPath = "./config.json";

  if (fs.existsSync(configPath)) {
    const rawConfig = fs.readFileSync(configPath, "utf-8");
    if (rawConfig.trim()) {
      config = JSON.parse(rawConfig);
    } else {
      console.warn("⚠️ config.json is empty. Using default config.");
    }
  }

  const output = allocateDiscounts(input, config);
  fs.writeFileSync("output.json", JSON.stringify(output, null, 2));
  console.log("✅ Allocation completed. Check output.json.");
}

module.exports = { allocateDiscounts };
