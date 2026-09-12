const express=require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware=require("../middlewares/auth.middleware")

const authRouter=express.Router();

/**
 * @route POST /api/auth/register
 * @description Register user
 * @access Public
 */
authRouter.post("/register",authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description login a user with email and password
 * @access Public
 */
authRouter.post("/login", authController.loginUserController)

/**
 * @route GET /api/auth/logout
 * @description remove token from user cookie and add that too blacklist
 * @access Public
 */
authRouter.get("/logout", authController.logoutuserController)

/**
 * @route GET /api/auth/get-me
 * @description get the detains of logged in user
 * @access Private
 */
authRouter.get("/get-me", authMiddleware.authUser,authController.getmeController)

module.exports=authRouter;