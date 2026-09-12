const express=require("express")
const authMiddleware=require("../middlewares/auth.middleware")
const interviewController=require("../controllers/interview.controller")
const upload=require("../middlewares/file.middleware")

const interviewRouter=express.Router();

/**
 * @route POST /api/interview
 * @description generate new intweview report with input self desc, resume pdf and job desc
 * @access Private
 */
interviewRouter.post("/",authMiddleware.authUser,upload.single("resume"), interviewController.generateInterviewReportController)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interview id
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser,interviewController.getInterviewReportByIdController)

/**
 * @route GET /api/interview/
 * @description get all the reports of an user
 * @acess private
 */
interviewRouter.get("/",authMiddleware.authUser,interviewController.getAllReportsByUserIdController)

module.exports=interviewRouter