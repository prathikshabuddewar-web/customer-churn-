// ------------------------------------------------------------
// churnLogic.js
// All the "business rules" of the project live in this file.
// Keeping them separate from the screens makes them easy to
// explain in the viva and easy to change later.
// ------------------------------------------------------------

// Starting data so the app is not empty on first run.
export const sampleCustomers = [
  { id: 1, name: "Ravi Kumar",   contract: "Month-to-month", tenure: 3,  monthlyCharges: 95,  supportCalls: 5, latePayments: 2, inactiveDays: 40 },
  { id: 2, name: "Anita Sharma", contract: "Two year",       tenure: 48, monthlyCharges: 60,  supportCalls: 0, latePayments: 0, inactiveDays: 2  },
  { id: 3, name: "John Mathew",  contract: "One year",       tenure: 14, monthlyCharges: 85,  supportCalls: 3, latePayments: 1, inactiveDays: 20 },
  { id: 4, name: "Priya Nair",   contract: "Month-to-month", tenure: 8,  monthlyCharges: 70,  supportCalls: 4, latePayments: 0, inactiveDays: 35 },
  { id: 5, name: "Suresh Reddy", contract: "Two year",       tenure: 60, monthlyCharges: 45,  supportCalls: 1, latePayments: 0, inactiveDays: 5  },
  { id: 6, name: "Fatima Khan",  contract: "Month-to-month", tenure: 24, monthlyCharges: 99,  supportCalls: 2, latePayments: 3, inactiveDays: 12 },
];

// Each rule adds some risk points. The total is the churn score (0 to 100).
// Every rule also has a "tip" which is shown to the manager as the reason.
export function calculateChurnScore(c) {
  let score = 0;
  const reasons = [];

  if (c.contract === "Month-to-month") {
    score += 25;
    reasons.push("Month-to-month contract (can leave any time)");
  }
  if (c.tenure < 12) {
    score += 20;
    reasons.push("New customer (less than 12 months)");
  }
  if (c.monthlyCharges > 80) {
    score += 15;
    reasons.push("High monthly bill");
  }
  if (c.supportCalls >= 4) {
    score += 20;
    reasons.push("Many support calls (4 or more)");
  }
  if (c.latePayments >= 2) {
    score += 10;
    reasons.push("Repeated late payments");
  }
  if (c.inactiveDays > 30) {
    score += 10;
    reasons.push("Not active for over 30 days");
  }

  return { score, reasons };
}

// Convert the number score into a simple label.
export function getRiskLevel(score) {
  if (score >= 60) return "High";
  if (score >= 30) return "Medium";
  return "Low";
}

// Suggest what the company can do to keep this customer.
export function getRetentionAdvice(level) {
  if (level === "High")
    return "Call the customer this week and offer a discount or a free plan upgrade.";
  if (level === "Medium")
    return "Send a feedback survey and a loyalty offer by email.";
  return "Customer is happy. Keep sending regular updates.";
}

// Adds score, level and advice to a customer object.
export function analyseCustomer(customer) {
  const { score, reasons } = calculateChurnScore(customer);
  const level = getRiskLevel(score);
  return { ...customer, score, reasons, level, advice: getRetentionAdvice(level) };
}
