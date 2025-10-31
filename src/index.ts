import express from "express";
import {firebaseAuth} from "./middleware/auth.middleware.js";
import userRoute from "./router/user.router.js"
import dotenv from "dotenv";
dotenv.config();

let app = express();

app.use(express.json());

app.use(firebaseAuth);

app.use("/api/users", userRoute);

app.listen(process.env.PORT, () => {
    console.log("Server started at port " + process.env.PORT);
})