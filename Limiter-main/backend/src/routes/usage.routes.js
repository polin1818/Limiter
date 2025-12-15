const router = require("express").Router();
const { setLimit, addUsage } = require("../controllers/usage.controller");

router.post("/set-limit", setLimit);
router.post("/add-usage", addUsage);

module.exports = router;
