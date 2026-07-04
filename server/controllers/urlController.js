import { customAlphabet } from "nanoid";
import Url from "../models/Url.js";

// Alphanumeric, no ambiguous characters (0/O, 1/l), 7 chars long
const nanoid = customAlphabet(
  "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz",
  7
);

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const generateUniqueCode = async () => {
  let code;
  let exists = true;
  // Loop guards against the (very rare) collision, re-rolling until unique
  while (exists) {
    code = nanoid();
    exists = await Url.findOne({ shortCode: code });
  }
  return code;
};

// @route POST /api/urls
export const createUrl = async (req, res, next) => {
  try {
    const { originalUrl, customAlias } = req.body;

    if (!originalUrl || !isValidUrl(originalUrl)) {
      return res.status(400).json({
        message: "Please provide a valid URL starting with http:// or https://",
      });
    }

    let shortCode;
    if (customAlias) {
      const aliasRegex = /^[a-zA-Z0-9_-]{3,20}$/;
      if (!aliasRegex.test(customAlias)) {
        return res.status(400).json({
          message: "Custom alias must be 3-20 characters (letters, numbers, - or _)",
        });
      }
      const taken = await Url.findOne({ shortCode: customAlias });
      if (taken) {
        return res.status(400).json({ message: "That alias is already taken" });
      }
      shortCode = customAlias;
    } else {
      shortCode = await generateUniqueCode();
    }

    const url = await Url.create({
      user: req.user._id,
      originalUrl,
      shortCode,
    });

    res.status(201).json({
      _id: url._id,
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      clicks: url.clicks,
      createdAt: url.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/urls
export const getUrls = async (req, res, next) => {
  try {
    const urls = await Url.find({ user: req.user._id }).sort({ createdAt: -1 });
    const formatted = urls.map((url) => ({
      _id: url._id,
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      clicks: url.clicks,
      isActive: url.isActive,
      createdAt: url.createdAt,
    }));
    res.json(formatted);
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/urls/:id
export const deleteUrl = async (req, res, next) => {
  try {
    const url = await Url.findById(req.params.id);
    if (!url) {
      return res.status(404).json({ message: "URL not found" });
    }
    if (url.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this URL" });
    }
    await url.deleteOne();
    res.json({ message: "URL deleted", _id: req.params.id });
  } catch (error) {
    next(error);
  }
};

// @route GET /:code  (public, not under /api - top-level redirect)
export const redirectToOriginal = async (req, res, next) => {
  try {
    const { code } = req.params;
    const url = await Url.findOne({ shortCode: code });

    if (!url || !url.isActive) {
      return res.status(404).send("Short URL not found");
    }

    if (url.expiresAt && url.expiresAt < new Date()) {
      return res.status(410).send("This short URL has expired");
    }

    url.clicks += 1;
    url.clickHistory.push({ referrer: req.get("referer") || "direct" });
    await url.save();

    return res.redirect(url.originalUrl);
  } catch (error) {
    next(error);
  }
};
