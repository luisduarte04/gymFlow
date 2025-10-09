import express from "express";
import UserController from "../controller/userController";

const userRoute = express.Router()

const userController = new UserController()

userRoute.get("/", userController.getAll)
userRoute.post("/", userController.createUser)
userRoute.delete("/:id", userController.deleteUser)
userRoute.patch("/:id", userController.updateUser)
userRoute.post("/authenticator", userController.authenticateUser)

export default userRoute