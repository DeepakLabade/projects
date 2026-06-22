import express from "express"
import dotenv from "dotenv"
import connectDB from "./utils/connectDB"
import userRouter from "./routes/user.route"

dotenv.config({})

const app = express()
connectDB()

app.use(express.json())

app.use("/api/v1/user", userRouter)

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.listen(3000, () => {
    console.log("running on a port 3000")
})