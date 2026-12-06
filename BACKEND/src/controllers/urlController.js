
import { nanoid } from "nanoid";
import Url from "../models/Url.js";
import validateUrl from "../utils/validateUrl.js";
import validateShortCode from "../utils/validateShortCode.js";
import validateExpiration from "../utils/validateExpiration.js";

// ==========================================
// 1. CREATE A SHORT URL
// ==========================================

export const createShortUrl = async (req, res, next) => {
  try {
    // Validate the original URL
    const urlValidation = validateUrl(req.body?.url);

    if (!urlValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: urlValidation.message,
      });
    }

    const originalUrl = urlValidation.normalizedUrl;

    // Validate the optional custom short code
    const codeValidation = validateShortCode(req.body?.customCode);

    if (!codeValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: codeValidation.message,
      });
    }

    // Validate the optional expiration date
    const expirationValidation = validateExpiration(req.body?.expiresAt);

    if (!expirationValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: expirationValidation.message,
      });
    }

    const expiresAt = expirationValidation.expirationDate;

    let shortCode;

    // Use custom code if provided
    if (codeValidation.normalizedCode) {
      shortCode = codeValidation.normalizedCode;

      // Check whether custom code already exists
      const existingUrl = await Url.exists({ shortCode });

      if (existingUrl) {
        return res.status(409).json({
          success: false,
          message: "This custom short code is already taken",
        });
      }
    } else {
      // Generate a random unique code
      do {
        shortCode = nanoid(7);
      } while (await Url.exists({ shortCode }));
    }

    // Save URL in MongoDB
    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      expiresAt,
    });

    // Generate short URL
    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    // Send success response
    return res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: {
        originalUrl: newUrl.originalUrl,
        shortCode: newUrl.shortCode,
        shortUrl,
        clicks: newUrl.clicks,
        createdAt: newUrl.createdAt,
        expiresAt: newUrl.expiresAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 2. REDIRECT TO ORIGINAL URL
// ==========================================

export const redirectToOriginalUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    // Find the URL in MongoDB
    const url = await Url.findOne({ shortCode });

    // Check whether the short URL exists
    if (!url) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    // Check whether the URL has expired
    if (url.expiresAt && url.expiresAt <= new Date()) {
      return res.status(410).json({
        success: false,
        message: "This short URL has expired",
      });
    }

    // Increase the click count only for active URLs
    url.clicks += 1;
    await url.save();

    // Redirect to the original URL
    return res.redirect(url.originalUrl);
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 3. GET URL ANALYTICS
// ==========================================

export const getUrlAnalytics = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    // Find the URL in MongoDB
    const url = await Url.findOne({ shortCode });

    // Check whether the URL exists
    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    // Check expiration status
    const isExpired = Boolean(
      url.expiresAt && url.expiresAt <= new Date()
    );

    // Return URL analytics
    return res.status(200).json({
      success: true,
      data: {
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        clicks: url.clicks,
        createdAt: url.createdAt,
        expiresAt: url.expiresAt,
        isExpired,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 4. DELETE A SHORT URL
// ==========================================

export const deleteShortUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    // Find and delete the URL from MongoDB
    const deletedUrl = await Url.findOneAndDelete({ shortCode });

    // Check whether the URL existed
    if (!deletedUrl) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    // Send success response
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
