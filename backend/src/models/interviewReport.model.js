const mongoose=require("mongoose");
const { string } = require("zod");

/**
 * -job description schema:string
 * -resume text:String
 * -self description:String
 * 
 * -Matchscore:number
 * 
 * Technical Questions: [{
 *              question:"",
 *              intent:"",
 *              answer:""
 *          }]
 * Behavioural Questions: [{
 *              question:"",
 *              intent:"",
 *              answer:""
 *          }]
 * Skill gaps:[{
 *          skill:"",
 *          severity:{
 *                  type:string,
 *                  enum:{kow,medium,high}
 *              },
 *          
 *      }]
 * preparation plan:[{
 *      day:number,
 *      focus:String,
 *      tastks:[String]
 * }]
 */
const technicalQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true, "technical question is required"],
    },
    intent:{
        type:String,
        required:[true,"intent is required"],
    },
    answer:{
        type:String,
        required:[true,"answer is required"]
    }

},{
    _id:false
})

const behavioralQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true, "technical question is required"],
    },
    intent:{
        type:String,
        required:[true,"intent is required"],
    },
    answer:{
        type:String,
        required:[true,"answer is required"]
    }

},{
    _id:false
})

const skillGapSchema=new mongoose.Schema({
    skill:{
        type:String,
        required:[true],
    },
    severity:{
        type:String,
        enum:["low","medium","high"],
        required:[true]
    }
},{
    _id:false
})

const preparationPlanSchema=new mongoose.Schema({
    day:{
        type:Number,
        required:[true]
    },
    focus:{
        type:String,
        required:[true],
    },
    tasks:[{
        type:String,
        required:[true],
    }]

})

const interviewReportSchema=new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true,"job description is required"]
    },
    resume:{
        type:String,

    },
    selfDescription:{
        type:String
    },
    matchScore:{
        type:Number,
        min:0,
        max:100
    },
    technicalQuestions:[technicalQuestionSchema],
    behavioralQuestions:[behavioralQuestionSchema],
    skillGaps:[skillGapSchema],
    preparationPlan:[preparationPlanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    title:{
        type:String,
        required:[true,"title of the job is required"]
    }
},{
    timestamps:true
})

const interviewReportModel=mongoose.model("interviewReport",interviewReportSchema)

module.exports=interviewReportModel