# MERN Expense Tracker

A full-stack expense management web application built with **MongoDB, Express.js, React, and Node.js**. It logs daily expenses, calculates real-time totals, and remembers product prices for automatic filling on repeat entries.

## Key Features
- **Expense Logging:** Add items with costs and view a live-updating total expense summary.
- **Smart Price Auto-Fill:** Typing a previously logged product automatically populates its last-used cost via HTML `<datalist>` suggestions and state matching.
- **Per-Entry Price Override:** Edit an auto-filled cost before submitting without altering past expense records.
- **Persistent Storage:** Stores data across two MongoDB collections (`expenses` for immutable transaction history and `products` for upserted item price memory).

## Tech Stack
- **Frontend:** React (Vite), Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose

## Running Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/itzvedant28-web/YOUR_REPO_NAME.git](https://github.com/itzvedant28-web/YOUR_REPO_NAME.git)
   cd YOUR_REPO_NAME
