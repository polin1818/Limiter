const router = require("express").Router();
const { registerOrGetUser } = require("../controllers/user.controller");

router.post("/register", registerOrGetUser);
module.exports = router;
