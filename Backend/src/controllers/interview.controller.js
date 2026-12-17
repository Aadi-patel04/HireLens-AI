const pdfParse = require('pdf-parse');
const {generateInterviewReport}  = require('../services/ai.service');  // Need to import as object destructuring because we are exporting multiple functions from ai.service.js
const interviewReportModel = require('../models/interviewReport.model');

async function generateInterviewReportController(req, res) {

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();

    const{selfDescription, jobDescription} = req.body;

    const interviewReportByAI = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription

    });

    //output the generated interview report and job title to the console for debugging purposes
    console.log("AI Generated Report:", interviewReportByAI);
    console.log("Job Title:", interviewReportByAI.title);

    //Creating a new interview report document in the database--->
  const interviewReport = await interviewReportModel.create({
        user : req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI

    });

    res.status(201).json({
        message: "Interview report generated successfully",
        interviewReport
    })


}


module.exports = {
    generateInterviewReportController
};