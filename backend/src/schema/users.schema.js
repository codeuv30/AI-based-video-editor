import mongoose from "mongoose";
import argon2 from "argon2";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: [true, "Username already exists"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "Email already exists"],
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    }
}, { timestamps: true });

userSchema.pre("save", async function (next) {
    this.set("password", await argon2.hash(this.password));
});

const userModel = mongoose.model("User", userSchema);

export default userModel;