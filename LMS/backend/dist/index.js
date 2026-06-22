"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const connectDB_1 = __importDefault(require("./utils/connectDB"));
const user_route_1 = __importDefault(require("./routes/user.route"));
dotenv_1.default.config({});
const app = (0, express_1.default)();
(0, connectDB_1.default)();
app.use(express_1.default.json());
app.use("/api/v1/user", user_route_1.default);
app.get("/", (req, res) => {
    res.send("Hello World");
});
app.listen(3000, () => {
    console.log("running on a port 3000");
});
