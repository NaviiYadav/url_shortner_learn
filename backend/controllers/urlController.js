import Url from "../models/Url.js";
import Click from "../models/Click.js";
import { nanoid } from "nanoid";

export const shortenUrl = async (req, res) => {
  const { longUrl } = req.body;
  const userId = req.user.id;

  const existing = await Url.findOne({ userId, longUrl });
  if (existing) {
    return res.json({
      shortUrl: `${process.env.BASE_URL}/${existing.shortCode}`,
    });
  }

  const shortCode = nanoid(7);
  await Url.create({ userId, longUrl, shortCode });

  res.status(201).json({
    shortUrl: `${process.env.BASE_URL}/${shortCode}`,
  });
};

// GET URL BY ID 
export const getUrlById = async (req, res) => {
  const url = await Url.findById(req.params.id);
  if (!url) return res.status(404).json({message: "URL not found"});

  if(
    req.user.role !== "ADMIN " &&
    url.userId.toString() !== req.user.id
  ){
    return res.status(403).json({message: " Access denied"})
  }
  res.json(url);
}

// UPDATE URL
 
export const updateUrl = async (req, res) => {   // naming convention should be updateUrlById
  const { longUrl } = req.body;
  const url = await Url.findById(req.params.id);

  if (!url) return res.status(404).json({ message: "URL not found" });

  if (
    req.user.role !== "ADMIN" &&
    url.userId.toString() !== req.user.id
  ) {
    return res.status(403).json({ message: "Access denied" });
  }

  url.longUrl = longUrl;
  await url.save();

  res.json({ message: "URL updated successfully", url });
};

/**
 * DELETE URL
 */
export const deleteUrl = async (req, res) => {
  const url = await Url.findById(req.params.id);
  if (!url) return res.status(404).json({ message: "URL not found" });

  if (
    req.user.role !== "ADMIN" &&
    url.userId.toString() !== req.user.id
  ) {
    return res.status(403).json({ message: "Access denied" });
  }

  await Click.deleteMany({ urlId: url._id });  // what is this ???
  await url.deleteOne();

  res.json({ message: "URL deleted successfully" });
};

// redirect to main url 
export const redirect = async (req, res) => {
  const { shortCode } = req.params;

  const url = await Url.findOne({ shortCode });
  if (!url) return res.status(404).send("URL not found");

  url.clickCount += 1;
  await url.save();

  await Click.create({
    urlId: url._id,
    ip: req.ip,
    userAgent: req.headers["user-agent"],
  });

  res.redirect(url.longUrl);
};

/**
 * GET ALL URLS (ADMIN ONLY)
 */
export const getAllUrls = async (req, res) => {
  const urls = await Url.find().populate("userId", "email role");
  res.json(urls);
};
export const myUrls = async (req, res) => {
  const urls = await Url.find({ userId: req.user.id });
  res.json(urls);
};
