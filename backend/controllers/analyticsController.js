import User from "../models/User.js";
import Url from "../models/Url.js";
import Click from "../models/Click.js";

export const myAnalytics = async (req, res) => {
  const urls = await Url.find({ userId: req.user.id });
  const totalClicks = urls.reduce((sum, u) => sum + u.clickCount, 0);
  // should show all the Clicks in the analytics ???

  res.json({
    totalUrls: urls.length,
    totalClicks,
    urls,
  });
};

export const adminAnalytics = async (req, res) => {
  res.json({
    totalUsers: await User.countDocuments(),
    totalUrls: await Url.countDocuments(),
    totalClicks: await Click.countDocuments(),
  });
};
