import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import {
  createTweet,
  getTweets,
  getTweetById,
  updateTweet,
  deleteTweet,
  likeTweet,
  unlikeTweet,
  addComment,
} from "../controllers/tweet.controllers.js";

const tweetRoutes = express.Router();

// CRUD
tweetRoutes.post("/", verifyToken, createTweet);
tweetRoutes.get("/", verifyToken, getTweets);
tweetRoutes.get("/:id", verifyToken, getTweetById);
tweetRoutes.put("/:id", verifyToken, updateTweet);
tweetRoutes.delete("/:id", verifyToken, deleteTweet);

// Likes & Comments
tweetRoutes.post("/:id/like", verifyToken, likeTweet);
tweetRoutes.post("/:id/unlike", verifyToken, unlikeTweet);
tweetRoutes.post("/:id/comment", verifyToken, addComment);

export default tweetRoutes;
