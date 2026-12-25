const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Sample data: replace with a database query when one is added
const dashboardData = {
  totalPatients: 1250,
  admittedPatients: 320,
  dischargedPatients: 890,
  doctorsAvailable: 48,
  bedsAvailable: 76,
  waitingTime: 18,
  bedOccupancy: 68
};

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hospital Analytics Backend is running!");
});

app.get("/api/dashboard", (req, res) => {
  res.json(dashboardData);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
