const express = require("express");
const router = express.Router();

const { chat } = require("../controllers/chatController");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/", authMiddleware(["student"]), chat); //send request to chat bot

module.exports = router;