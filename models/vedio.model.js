import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
    {
        _id: mongoose.Schema.Types.ObjectId,
        title: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        user_id: 
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        videoUrl: {
            type: String,
            required: true
        },

        thumbnailUrl: {
            type: String,
            required: true
        },

        thumbnailId: {
            type: String,
            required: true
        },

        catagory: {
            type: String,
            required: true
        },

        views: {
            type: Number,
            default: 0,
            min : 0
        },

        tags: [{
            type: String,
        }],

        likes: [{
            type: Number,
            default: 0,
            min: 0
        }],

        dislikes: [{
            type: Number,
            default: 0,
            min: 0
        }],
        
        likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        disLikedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        viewedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    },
    
    {
        timestamps: true
    }
);

export const Vedio = mongoose.model("Vedio", videoSchema);