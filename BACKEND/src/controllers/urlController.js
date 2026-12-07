
import { nanoid } from "nanoid";
import Url from "../models/Url.js";
import validateUrl from "../utils/validateUrl.js";
import validateShortCode from "../utils/validateShortCode.js";
import validateExpiration from "../utils/validateExpiration.js";
import Click from "../models/Click.js";
import mongoose from "mongoose";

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
      user: req.user.id,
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
    const url = await Url.findOne({
  shortCode,
});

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
    await Promise.all([
  Url.updateOne(
    { _id: url._id },
    { $inc: { clicks: 1 } }
  ),
  Click.create({
    url: url._id,
  }),
]);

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
    const url = await Url.findOne({
  shortCode,
  user: req.user.id,
});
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
    const deletedUrl = await Url.findOneAndDelete({
  shortCode,
  user: req.user.id,
});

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




export const getMyUrls = async (req, res, next) => {
  try {
    const page = req.query.page === undefined
  ? 1
  : Number(req.query.page);

const limit = req.query.limit === undefined
  ? 10
  : Number(req.query.limit);

if (
  !Number.isSafeInteger(page) ||
  page < 1 ||
  !Number.isSafeInteger(limit) ||
  limit < 1 ||
  limit > 100
) {
  return res.status(400).json({
    success: false,
    message: "Page must be a positive integer and limit must be between 1 and 100.",
  });
}

    const search = typeof req.query.search === "string"
      ? req.query.search.trim()
      : "";

    if (search.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Search query cannot exceed 100 characters.",
      });
    }

    const skip = (page - 1) * limit;

    // Escape special regex characters
    const escapedSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    // Always restrict results to the logged-in user
    const filter = {
      user: req.user.id,
    };

    if (search) {
      filter.$or = [
        { originalUrl: { $regex: escapedSearch, $options: "i" } },
        { shortCode: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const [urls, totalUrls] = await Promise.all([
      Url.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Url.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        urls,
        pagination: {
          totalUrls,
          currentPage: page,
          totalPages: Math.ceil(totalUrls / limit),
          limit,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};



export const getClickAnalytics = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const { from, to } = req.query;

    const url = await Url.findOne({
      shortCode,
      user: req.user.id,
    });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    // Default range: last 30 days
    const endDate = to ? new Date(to) : new Date();

    const startDate = from
      ? new Date(from)
      : new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Validate dates
    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format.",
      });
    }

    if (startDate > endDate) {
      return res.status(400).json({
        success: false,
        message: "'from' date cannot be later than 'to' date.",
      });
    }

    const MAX_DATE_RANGE = 365 * 24 * 60 * 60 * 1000;

if (endDate.getTime() - startDate.getTime() > MAX_DATE_RANGE) {
  return res.status(400).json({
    success: false,
    message: "Date range cannot exceed 365 days.",
  });
}

    const dailyClicks = await Click.aggregate([
      {
        $match: {
          url: url._id,
          clickedAt: {
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$clickedAt",
            },
          },
          clicks: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const totalClicks = dailyClicks.reduce(
      (total, item) => total + item.clicks,
      0
    );

    return res.status(200).json({
      success: true,
      data: {
        shortCode: url.shortCode,
        totalClicks,
        dateRange: {
          from: startDate,
          to: endDate,
        },
        dailyClicks,
      },
    });
  } catch (error) {
    next(error);
  }
};


export const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [
      totalUrls,
      clickResult,
      topUrls,
      recentUrls,
    ] = await Promise.all([
      // Total URLs created by this user
      Url.countDocuments({ user: userId }),

      // Total clicks across all their URLs
      Url.aggregate([
        { $match: { user: new mongoose.Types.ObjectId(userId) } },
        {
          $group: {
            _id: null,
            totalClicks: { $sum: "$clicks" },
          },
        },
      ]),

      // Five most popular URLs
      Url.find({ user: userId })
        .sort({ clicks: -1 })
        .limit(5)
        .select("originalUrl shortCode clicks createdAt"),

      // Five recently created URLs
      Url.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("originalUrl shortCode clicks createdAt"),
    ]);

    const totalClicks = clickResult[0]?.totalClicks || 0;

        return res.status(200).json({
      success: true,
      data: {
        totalUrls,
        totalClicks,
        topUrls,
        recentUrls,
      },
    });
  } catch (error) {
    next(error);
  }
}
