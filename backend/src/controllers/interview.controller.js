const pdfParse=require("pdf-parse")
const generateInterviewReport=require("../services/ai.service")
const interviewReportModel=require("../models/interviewReport.model")
const { selfDescription } = require("../services/temp")

async function generateInterviewReportController(req,res){

    const resumeContent= await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {selfDescription,jobDescription}=req.body

    const interviewReportByAI=await generateInterviewReport({
        resume:resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport=await interviewReportModel.create({
        user:req.user.id,
        resume:resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    })

    return res.status(201).json({
        message:"Interview report generated successfully",
        interviewReport
    })
}

async function getInterviewReportByIdController(req,res){
    const {interviewId}=req.params

    const interviewReport=await interviewReportModel.findOne({
        _id:interviewId, user:req.user.id
    })

    if(!interviewReport){
        return res.status(404).json({
            message:"Report not found"
        })
    }
    return res.status(200).json({
        message:"Interview report fetched successfully",
        interviewReport
    })
}

async function getAllReportsByUserIdController(req,res){
    const userId=req.user.id

    const reports=await interviewReportModel.find({user:userId}).sort({createdAt:-1})
    .select("-resume -selfDescription -jobDescription -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan -__v")

    res.status(200).json({
        message:"Reports fetched successfully",
        reports
    })
}

module.exports={
    generateInterviewReportController,
    getInterviewReportByIdController,
    getAllReportsByUserIdController
}