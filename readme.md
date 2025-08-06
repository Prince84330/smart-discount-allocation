# 🧠 Smart Discount Allocation Engine

### 🎯 Objective:
Allocate a fixed discount budget (`siteKitty`) fairly among sales agents based on:
- Performance score
- Seniority (in months)
- Target achievement (%)
- Number of active clients

---

### ✅ Features
- Accepts input JSON with agent data and optional config
- Normalizes metrics to fairly compute allocation weights
- Outputs JSON with `assignedDiscount` and `justification`
- Handles edge cases like equal scores and rounding errors
- Configurable min/max allocations

---

### 📂 Files

| File                  | Purpose                        |
|-----------------------|--------------------------------|
| `allocationEngine.js` | Main allocation logic          |
| `sampleInput.json`    | Sample data to run the engine  |
| `output.json`         | Generated output after running |
| `test/test_cases.js`  | Test runner for edge cases     |

---

### ▶️ How to Run

1. **Install Node.js** (if not installed)
2. In the project directory:

```bash
node allocationEngine.js
