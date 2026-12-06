
import { nanoid } from "nanoid";
import Url from "../models/Url.js";

export const createShortUrl = async (req, res, next) => {
  try {
    const { url } = req.body;

    // 1. Check whether URL was provided
    if (!url) {
      return res.status(400).json({
        success: false,
        message: "Please provide a URL",
      });
    }

    // 2. Validate URL format and protocol
    let parsedUrl;

    try {
      parsedUrl = new URL(url);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid URL",
      });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        success: false,
        message: "Only HTTP and HTTPS URLs are allowed",
      });
    }

    // 3. Generate a unique short code
    let shortCode;

    do {
      shortCode = nanoid(7);
    } while (await Url.exists({ shortCode }));

    // 4. Save URL in MongoDB
    const newUrl = await Url.create({
      originalUrl: parsedUrl.href,
      shortCode,
    });

    // 5. Generate short URL
    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    // 6. Send response
    return res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: {
        originalUrl: newUrl.originalUrl,
        shortCode: newUrl.shortCode,
        shortUrl,
        clicks: newUrl.clicks,
        createdAt: newUrl.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};



export const redirectToOriginalUrl = async (req, res, next) => {
  try {
    // 1. Get the short code from the URL
    const { shortCode } = req.params;

    // 2. Find the original URL in MongoDB
    const url = await Url.findOne({ shortCode });

    // 3. Check whether the short URL exists
    if (!url) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    // 4. Increase the click count
    url.clicks += 1;
    await url.save();

    // 5. Redirect to the original URL
    return res.redirect(url.originalUrl);

  } catch (error) {
    next(error);
  }
};



export const getUrlAnalytics = async (req, res, next) => {
  try {
    // 1. Get short code from request parameters
    const { shortCode } = req.params;

    // 2. Find the URL in MongoDB
    const url = await Url.findOne({ shortCode });

    // 3. Check whether the URL exists
    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    // 4. Return URL analytics
    return res.status(200).json({
      success: true,
      data: {
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        clicks: url.clicks,
        createdAt: url.createdAt,
      },
    });

  } catch (error) {
    next(error);
  }
};



export const deleteShortUrl = async (req, res, next) => {
  try {
    // 1. Get short code from request parameters
    const { shortCode } = req.params;

    // 2. Find and delete the URL from MongoDB
    const deletedUrl = await Url.findOneAndDelete({ shortCode });

    // 3. Check whether the URL existed
    if (!deletedUrl) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    // 4. Send success response
    return res.status(200).json({
      success: true,
      message: "Short URL deleted successfully",
      data: {
        shortCode: deletedUrl.shortCode,
      },
    });

  } catch (error) {
    next(error);
  }
};
