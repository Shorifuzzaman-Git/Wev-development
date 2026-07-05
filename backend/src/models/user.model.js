import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            minLength: 1,
            maxLength: 15,
        },

        password: {
            type: String,
            required: true,
            minLength: 6,
            maxLength: 10,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            minLength: 1,
            maxLength: 15,
        },
    },
    {
        timestamps: true,
    }


);

export const user=mongoose.model("User",userSchema);
