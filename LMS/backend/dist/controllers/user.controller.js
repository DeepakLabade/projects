"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signin = exports.signup = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const zod_1 = __importDefault(require("zod"));
const user_model_1 = __importDefault(require("../models/user.model"));
const signup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = zod_1.default.object({
        username: zod_1.default.string().min(4).max(30),
        email: zod_1.default.email().max(40),
        password: zod_1.default.string().min(6).max(40)
    });
    const parsedData = data.safeParse(req.body);
    if (!parsedData.success) {
        res.status(400).json({
            msg: "invalid type of data"
        });
        return;
    }
    try {
        const { username, email, password } = parsedData.data;
        const existingUser = yield user_model_1.default.findOne({ email });
        if (existingUser) {
            res.status(400).json({
                msg: "user already exist"
            });
            return;
        }
        const hashedPassword = yield bcryptjs_1.default.hash(password, 13);
        yield user_model_1.default.create({
            username,
            email,
            password: hashedPassword
        });
        res.status(200).json({
            msg: "signup succesfully"
        });
    }
    catch (error) {
        console.log("signup error: ", error);
        res.json({
            msg: "signup failed"
        });
        return;
    }
});
exports.signup = signup;
const signin = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = zod_1.default.object({
            email: zod_1.default.email().max(40),
            password: zod_1.default.string().min(6).max(40)
        });
        const parsedData = data.safeParse(req.body);
        if (!parsedData.success) {
            res.status(400).json({
                msg: "invalid type of data"
            });
            return;
        }
        const { email, password } = parsedData.data;
        const existingUser = yield user_model_1.default.findOne({ email });
        if (!existingUser) {
            res.status(400).json({
                msg: "user doesn't exist"
            });
            return;
        }
        const isPasswordCorrect = yield bcryptjs_1.default.compare(password, existingUser.password);
        if (!isPasswordCorrect) {
            res.status(400).json({
                msg: "invalid credentials"
            });
            return;
        }
        const token = yield jsonwebtoken_1.default.sign({
            id: existingUser._id
        }, process.env.JWT_SECRET, {
            expiresIn: "2d"
        });
        res.status(200).cookie("token", token, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })
            .json({
            user: existingUser,
            msg: "signin successfully"
        });
        return;
    }
    catch (error) {
        console.log("signin error: ", error);
        res.status(400).json({
            msg: "signin failed"
        });
    }
});
exports.signin = signin;
