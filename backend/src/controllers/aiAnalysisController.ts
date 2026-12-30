import { Request, Response } from "express";
import { analyzeScam } from "../services/mlService";

export const aiAnalysisController = async (
  req: Request,
  res: Response
) => {
  try {
    const { content, scanType } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Content is required"
      });
    }

    if (!["SMS message", "Email"].includes(scanType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid scan type"
      });
    }

    const result = await analyzeScam(content, scanType);

    return res.status(200).json(result);

  } catch (error) {
    console.error("AI Analysis Error:", error);

    return res.status(503).json({
      success: false,
      message: "AI analysis is temporarily unavailable"
    });
  }
};