# Customer Churn Predictor (React JS)

A small web app that tells a company which customers are likely to leave
(churn), why, and what to do about it.

## How to run
1. Install Node.js (version 18 or higher) from nodejs.org
2. Open a terminal in this folder
3. `npm install`
4. `npm run dev`
5. Open the link shown (usually http://localhost:5173)

## Features
- Dashboard with total customers, high risk count, average score, revenue at risk
- Risk distribution bar chart (High / Medium / Low)
- Add new customer with form validation
- Search by name and filter by risk level
- "Why?" button shows the reasons and a retention suggestion
- Delete customers, reset sample data
- Download report as CSV (opens in Excel)
- Data is saved in the browser (localStorage)

## How the churn score works
Each customer starts at 0. Points are added for risk factors:

| Rule                               | Points |
|------------------------------------|--------|
| Month-to-month contract            | +25    |
| Less than 12 months with us        | +20    |
| 4 or more support calls            | +20    |
| Monthly bill above 80              | +15    |
| 2 or more late payments            | +10    |
| Inactive for more than 30 days     | +10    |

Score 60 and above = High, 30 to 59 = Medium, below 30 = Low.
(Rules are in `src/churnLogic.js`; change the numbers there to tune it.)

## Folder structure
- `src/churnLogic.js`   : scoring rules and sample data
- `src/App.jsx`         : main page, holds the state (customer list, search, filter)
- `src/components/`     : StatCards, RiskChart, CustomerForm, CustomerTable
- `src/App.css`         : all styling

## Team work split (suggestion)
- Member 1: churnLogic.js (rules, data)
- Member 2: CustomerForm.jsx (form + validation)
- Member 3: CustomerTable.jsx + App.jsx (filters, table)
- Member 4: StatCards.jsx, RiskChart.jsx, App.css (dashboard, design)
- Leader / PM: testing, README, presentation

## Future scope
Connect to a real database, train a machine learning model (logistic
regression) on past data, add login for managers.
