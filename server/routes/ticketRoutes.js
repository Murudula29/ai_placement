// server/routes/ticketRoutes.js
const express = require("express");
const router = express.Router();

const {
  createTicket,
  getAllTickets,
  resolveTicket,
} = require("../controllers/ticketController");

// Create ticket
router.post("/", createTicket);

// Get all tickets
router.get("/", getAllTickets);

// FIXED: Resolve route (moved resolve BEFORE id)
router.put("/resolve/:id", resolveTicket);

module.exports = router;
