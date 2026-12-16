
import {
    getAllInterviewReports,
    generateInterviewReport,
    getInterviewReportById,
    generateResumePdf
} from "../services/interview.api";

import { useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";


export const useInterview = () => {

    const context = useContext(InterviewContext);
    const { interviewId } = useParams();

    if (!context) {
        throw new Error(
            "useInterview must be used within an InterviewProvider"
        );
    }

    const {
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports
    } = context;


    // 1. Generate Interview Report
    const generateReport = async ({
        jobDescription,
        selfDescription,
        resumeFile
    }) => {

        setLoading(true);

        try {
            const response = await generateInterviewReport({
                jobDescription,
                selfDescription,
                resumeFile
            });

            if (!response?.interviewReport) {
                throw new Error("Interview report not received");
            }

            setReport(response.interviewReport);

            return response.interviewReport;

        } catch (error) {

            console.error(
                "GENERATE REPORT ERROR:",
                error.response?.data || error.message
            );

            return null;

        } finally {
            setLoading(false);
        }
    };


    // 2. Get Interview Report By ID
    const getReportById = async (interviewId) => {

        setLoading(true);

        try {
            const response = await getInterviewReportById(interviewId);

            if (!response?.interviewReport) {
                throw new Error("Interview report not found");
            }

            setReport(response.interviewReport);

            return response.interviewReport;

        } catch (error) {

            console.error(
                "GET REPORT ERROR:",
                error.response?.data || error.message
            );

            return null;

        } finally {
            setLoading(false);
        }
    };


    // 3. Get All Interview Reports
    const getReports = async () => {

        setLoading(true);

        try {
            const response = await getAllInterviewReports();

            const interviewReports = response?.interviewReports || [];

            setReports(interviewReports);

            return interviewReports;

        } catch (error) {

            console.error(
                "GET ALL REPORTS ERROR:",
                error.response?.data || error.message
            );

            return [];

        } finally {
            setLoading(false);
        }
    };


    // 4. Download Resume PDF
    const getResumePdf = async (interviewReportId) => {
    setLoading(true);

    try {
        const response = await generateResumePdf({
            interviewReportId
        });

        const blob = new Blob([response], {
            type: "application/pdf"
        });

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `resume_${interviewReportId}.pdf`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(url);

    } catch (error) {
        console.error("PDF DOWNLOAD ERROR:", error);
    } finally {
        setLoading(false);
    }
};


    // 5. Load Reports
    useEffect(() => {

        if (interviewId) {
            getReportById(interviewId);
        } else {
            getReports();
        }

    }, [interviewId]);


    return {
        loading,
        report,
        reports,
        generateReport,
        getReportById,
        getReports,
        getResumePdf
    };
};
