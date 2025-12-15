const DataUsage = require("../models/DataUsage");

exports.setLimit = async (req, res) => {
  const { userId, limitMB } = req.body;
  const usage = await DataUsage.findOneAndUpdate(
    { userId },
    { limitMB, usedMB: 0, notified: false },
    { new: true }
  );
  res.json(usage);
};

exports.addUsage = async (req, res) => {
  const { userId, usedMB } = req.body;
  const usage = await DataUsage.findOne({ userId });

  usage.usedMB += usedMB;

  let limitReached = false;
  if (usage.usedMB >= usage.limitMB && !usage.notified) {
    usage.notified = true;
    limitReached = true;
  }

  await usage.save();
  res.json({ usedMB: usage.usedMB, limitReached });
};
