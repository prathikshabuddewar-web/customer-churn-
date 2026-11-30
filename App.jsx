import { useState, useEffect } from "react";
import { sampleCustomers, analyseCustomer } from "./churnLogic";
import StatCards from "./components/StatCards";
import RiskChart from "./components/RiskChart";
import CustomerForm from "./components/CustomerForm";
import CustomerTable from "./components/CustomerTable";

// Key used to save data in the browser so it stays after refresh.
const STORAGE_KEY = "churn-customers";

function loadCustomers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : sampleCustomers;
  } catch (error) {
    return sampleCustomers;
  }
}

export default function App() {
  const [customers, setCustomers] = useState(loadCustomers);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");

  // Save to the browser every time the customer list changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  }, [customers]);

  // Calculate the score for every customer.
  const analysed = customers.map(analyseCustomer);

  // Apply the search box and risk dropdown.
  const visible = analysed.filter((c) => {
    const nameMatches = c.name.toLowerCase().includes(search.toLowerCase());
    const levelMatches = riskFilter === "All" || c.level === riskFilter;
    return nameMatches && levelMatches;
  });

  function addCustomer(newCustomer) {
    setCustomers([...customers, { ...newCustomer, id: Date.now() }]);
  }

  function deleteCustomer(id) {
    setCustomers(customers.filter((c) => c.id !== id));
  }

  function resetData() {
    setCustomers(sampleCustomers);
  }

  // Download the analysed list as a CSV file (opens in Excel).
  function exportCsv() {
    const header = "Name,Contract,Tenure,Monthly Charges,Score,Risk,Advice";
    const rows = analysed.map(
      (c) => `${c.name},${c.contract},${c.tenure},${c.monthlyCharges},${c.score},${c.level},"${c.advice}"`
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "churn-report.csv";
    link.click();
  }

  return (
    <div className="page">
      <header className="top">
        <div>
          <h1>Customer Churn Predictor</h1>
          <p>Find customers who may leave, and see what to do about it.</p>
        </div>
        <div className="top-buttons">
          <button className="btn light" onClick={exportCsv}>Download report</button>
          <button className="btn light" onClick={resetData}>Reset sample data</button>
        </div>
      </header>

      <StatCards customers={analysed} />

      <div className="row">
        <RiskChart customers={analysed} />
        <CustomerForm onAdd={addCustomer} />
      </div>

      <section className="card">
        <div className="filters">
          <h2>Customers</h2>
          <input
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
            <option>All</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
        <CustomerTable customers={visible} onDelete={deleteCustomer} />
      </section>
    </div>
  );
}
