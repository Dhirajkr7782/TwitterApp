import Tweet from "../models/tweet.model.js";
import { StatusCodes } from "http-status-codes";


export const createTweet = async (req, res) => {
  try {
    const tweet = await Tweet.create({
      content: req.body.content,
      image: req.body.image || "",
      author: req.user.id, 
    });

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Tweet created successfully",
      data: tweet,
    });
  } catch (error) {
    res.status(StatusCodes.BAD_REQUEST).json({ success: false, error: error.message });
  }
};


export const getTweets = async (req, res) => {
  try {
    const tweets = await Tweet.find()
      .populate("author", "username email")
      .populate("comments.user", "username")
      .sort({ createdAt: -1 }); // newest first

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Tweets fetched successfully",
      data: tweets,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, error: error.message });
  }
};


export const getTweetById = async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id)
      .populate("author", "username email")
      .populate("comments.user", "username");

    if (!tweet) {
      return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: "Tweet not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Tweet fetched successfully",
      data: tweet,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, error: error.message });
  }
};


export const updateTweet = async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);

    if (!tweet) return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: "Tweet not found" });

    if (tweet.author.toString() !== req.user.id) {
      return res.status(StatusCodes.UNAUTHORIZED).json({ success: false, message: "Not authorized" });
    }

    tweet.content = req.body.content || tweet.content;
    tweet.image = req.body.image || tweet.image;
    await tweet.save();

    res.status(StatusCodes.OK).json({ success: true, message: "Tweet updated successfully", data: tweet });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, error: error.message });
  }
};


export const deleteTweet = async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);

    if (!tweet) return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: "Tweet not found" });

    if (tweet.author.toString() !== req.user.id) {
      return res.status(StatusCodes.UNAUTHORIZED).json({ success: false, message: "Not authorized" });
    }

    await tweet.deleteOne();

    res.status(StatusCodes.OK).json({ success: true, message: "Tweet deleted successfully" });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, error: error.message });
  }
};


export const likeTweet = async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);

    if (!tweet) return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: "Tweet not found" });

    if (tweet.likes.includes(req.user.id)) {
      return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Already liked" });
    }

    tweet.likes.push(req.user.id);
    await tweet.save();

    res.status(StatusCodes.OK).json({ success: true, message: "Tweet liked", data: tweet });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, error: error.message });
  }
};


export const unlikeTweet = async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);

    if (!tweet) return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: "Tweet not found" });

    tweet.likes = tweet.likes.filter((id) => id.toString() !== req.user.id);
    await tweet.save();

    res.status(StatusCodes.OK).json({ success: true, message: "Tweet unliked", data: tweet });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, error: error.message });
  }
};


export const addComment = async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);

    if (!tweet) return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: "Tweet not found" });

    const comment = {
      user: req.user.id,
      text: req.body.text,
    };

    tweet.comments.push(comment);
    await tweet.save();

    res.status(StatusCodes.OK).json({ success: true, message: "Comment added", data: tweet });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, error: error.message });
  }
};
