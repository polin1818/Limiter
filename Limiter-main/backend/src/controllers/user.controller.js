const User = require("../models/User");
const DataUsage = require("../models/DataUsage");

exports.registerOrGetUser = async (req, res) => {
  const { deviceId } = req.body;
  if (!deviceId) return res.status(400).json({ error: "deviceId required" });

  let user = await User.findOne({ deviceId });
  if (!user) {
    user = await User.create({ deviceId });
    await DataUsage.create({ userId: user._id });
  }

  res.json({ userId: user._id });
};
