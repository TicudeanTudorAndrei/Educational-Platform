const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");

router.post("/register", register); //register new user
router.post("/login", login); //login into existing user

module.exports = router;