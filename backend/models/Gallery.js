import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        imageUrl: {
            type: String,
            required: true,
        },

        description: {
            type: String,
        },

        category: {
            type: String,
            enum: ["event", "crusade", "youth", "general"],
            default: "general",
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    { timestamps: true }
);

export default mongoose.model("Gallery", gallerySchema);