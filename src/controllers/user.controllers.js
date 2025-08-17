import User from "../models/user.model.js";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";
export const createUser = async (req, res) => {
    try {
        const {username,email,password} = req.body;
        const existingUser = await User.findOne({
            $or: [{username}, {email}]
        })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }
        const user = new User({
            username,
            email,
            password
        });
        await user.save();
        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"})
}
}

export const login = async(req,res)=>{
    try {
        const {password, email} = req.body;
        const user = await User.findOne({email});
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            });
        }
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true
        });
        res.cookie("accessToken", accessToken, {
            httpOnly: true, 
        });
        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                id: user._id,
                username: user.username,
                email: user.email,
                accessToken
            }
        });
    } catch (error) {
        console.error("Error logging in user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
}
}

export const profile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        return res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        console.error("Error fetching user profile:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
export const getUserById = async(req,res)=>{
         try {
            const userId = req.user.id
            const user = await User.findById(userId).select("-password");
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }
            return res.status(200).json({
                success: true,
                data: user
            });
         } catch (error) {
            console.error("Error fetching user by ID:", error);
            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
         }
}
export const updateUser = async (req, res) => {
    try {
        const userId = req.user.id;
        const { username, email } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { username, email },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: updatedUser
        });
    } catch (error) {
        console.error("Error updating user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }

}
export const deleteUser = async (req, res) => {
    try {
        const userId = req.user.id;

        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
export const followUser = async (req, res) => {
    try {
        const userId = req.user.id;
        const followUserId = req.params.id;

        if (userId === followUserId) {
            return res.status(400).json({
                success: false,
                message: "You cannot follow yourself"
            });
        }

        const user = await User.findById(userId);
        const followUser = await User.findById(followUserId);

        if (!followUser) {
            return res.status(404).json({
                success: false,
                message: "User to follow not found"
            });
        }

        if (user.following.includes(followUserId)) {
            return res.status(400).json({
                success: false,
                message: "You are already following this user"
            });
        }

        user.following.push(followUserId);
        followUser.followers.push(userId);

        await user.save();
        await followUser.save();

        return res.status(200).json({
            success: true,
            message: "Followed user successfully",
            data: {
                following: user.following,
                followers: followUser.followers
            }
        });
    } catch (error) {
        console.error("Error following user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
export const unfollowUser = async (req, res) => {
    try {
        const userId = req.user.id;
        const unfollowUserId = req.params.id;

        if (userId === unfollowUserId) {
            return res.status(400).json({
                success: false,
                message: "You cannot unfollow yourself"
            });
        }

        const user = await User.findById(userId);
        const unfollowUser = await User.findById(unfollowUserId);

        if (!unfollowUser) {
            return res.status(404).json({
                success: false,
                message: "User to unfollow not found"
            });
        }

        if (!user.following.includes(unfollowUserId)) {
            return res.status(400).json({
                success: false,
                message: "You are not following this user"
            });
        }

        user.following = user.following.filter(id => id.toString() !== unfollowUserId);
        unfollowUser.followers = unfollowUser.followers.filter(id => id.toString() !== userId);

        await user.save();
        await unfollowUser.save();

        return res.status(200).json({
            success: true,
            message: "Unfollowed user successfully",
            data: {
                following: user.following,
                followers: unfollowUser.followers
            }
        });
    } catch (error) {
        console.error("Error unfollowing user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
export const searchUsers = async (req, res) => {
    try {
        const { query } = req.query;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: "Search query is required"
            });
        }

        const users = await User.find({
            $or: [
                { username: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } }
            ]
        }).select("-password");

        return res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        console.error("Error searching users:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}