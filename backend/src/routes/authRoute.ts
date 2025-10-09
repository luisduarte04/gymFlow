import express from "express";
import authController from "../controller/authController";

const authRoute = express.Router()

authRoute.post("/", authController.login)

export default authRoute