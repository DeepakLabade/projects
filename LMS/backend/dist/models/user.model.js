"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["student", "instructor"],
        default: "student"
    },
    enrolledCourses: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Course"
        }],
    photoUrl: {
        type: String,
        default: ""
    }
}, { timestamps: true });
const userModel = (0, mongoose_1.model)("User", userSchema);
exports.default = userModel;
