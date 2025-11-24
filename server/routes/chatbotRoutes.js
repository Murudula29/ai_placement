const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/chatbotController");

router.post("/message", ctrl.chatMessage);
router.post("/upload", ctrl.uploadMiddleware, ctrl.uploadAndAnalyze);
router.get("/history", ctrl.getHistory);
router.post("/reset", ctrl.resetHistory);

module.exports = router;
