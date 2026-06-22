import { model, Schema } from "mongoose";

const userSchema = new Schema({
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
        type: Schema.Types.ObjectId,
        ref:"Course"
    }],
    photoUrl: {
        type: String,
        default: ""
    }
}, {timestamps: true})

const userModel = model("User", userSchema);
export default userModel