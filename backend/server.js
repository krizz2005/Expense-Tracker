const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const expenseRoutes = require('./routes/expenseRoutes');

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json()); 

app.use('/api/expenses', expenseRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route is not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running ${PORT}`);
});