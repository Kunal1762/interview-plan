const {GoogleGenAI}=require("@google/genai")
const {z}=require('zod')

const ai=new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema=z.object({
    matchScore:z.number().describe("a number between 0 to 100 (inclusive) indication how well the candidate's profile match the describe"),
    technicalQuestions:z.array(z.object({
        question:z.string().describe("The technical question that can be asked in the interview"),
        intent:z.string().describe("The intention of interviewer behind this question. What he wants to know by asking this question"),
        answer:z.string().describe("How to answer this question in an interview, what points to cover, what approaches to explain etc")

    })).describe("the technical questions that can be asked in the interview along with their intention and answer"),
    behavioralQuestions:z.array(z.object({
        question:z.string().describe("Behavioral question that can be asked in the interview"),
        intent:z.string().describe("The intention of interviewer behind this question"),
        answer:z.string().describe("How to answer this question in an interview")
    })).describe("the behavioral questions that can be asked in the interview along with their intention and answer"),
    skillGaps:z.array(z.object({
        skill:z.string().describe("The skill which the candidate is lacking"),
        severity:z.enum(["low","medium",'high']).describe("the severity of the skill gaps i.e how necessary the skill is ")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan:z.array(z.object({
        day:z.number().describe("the day number in the preparation plan. starting from 1"),
        focus:z.string().describe("the focus of the day in the preparation plan i.e what is the candidate gonna be studying today"),
        tasks:z.array(z.string()).describe("List of tasks to be done on this day to follow preparation plan")
    })).describe("a day wise preparation plan for the candidate to follow in order to prepare for the interview"),
    title:z.string().describe("The title of the job")

})

async function generateInterviewReport({resume,selfDescription,jobDescription}){

    const prompt=`Generate an interview report for a candidate with following details:
                resume:${resume},
                self describe:  ${selfDescription},
                job describe:${jobDescription}`


    const response=await ai.models.generateContent({
        model:"gemini-3.5-flash",
        contents:prompt,
        config:{
            responseMimeType:"application/json",
            responseJsonSchema:z.toJSONSchema(interviewReportSchema)
        }
    })
    
    return JSON.parse(response.text)

}

module.exports=generateInterviewReport