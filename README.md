# Personal Expense Tracker

This is a full-stack Personal Expense Tracker application built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to easily keep track of their daily expenses, categorize them properly, and check live analytics. The application is completely updated to handle currency transactions in Indian Rupees (₹ INR).

## 🔗 Live Deployments

* **Frontend Live Demo Portal:** https://expense-tracker-nine-alpha-80.vercel.app/
* **Backend API Web Service:** https://expense-tracker-olxo.onrender.com

---

## 🛠️ Project Architecture

The repository uses a clean monorepo architecture, splitting the frontend and backend parts into individual modular directories for easy scaling.

* **Backend Framework:** Built with Node.js and Express. It uses REST APIs (`GET`, `POST`, `DELETE`) with strict status code responses like `201`, `400`, `404`, `500`.
* **Database Connection:** MongoDB Atlas handled securely through Mongoose schemas with validation checks (e.g., stopping empty values or negative entries).
* **Frontend Portal:** Built using React (Vite) and styled cleanly without heavy frameworks to ensure very fast rendering. It uses Axios for handling asynchronous network calls.
* **Smart Metrics Panel:** The dashboard dynamically processes your entries to calculate total expenditure, active transaction counts, and it automatically finds which category you spent the most money in.

---

## 🚀 Setup & Installation Guide

If you want to pull this code down and run it on your local system, follow these steps:

### 1. Clone the Code Base
```bash
git clone [https://github.com/krizz2005/Expense-Tracker.git](https://github.com/krizz2005/Expense-Tracker.git)
cd Expense-Tracker
