import { Router } from "express";
import mongoose from "mongoose";
import { Course } from "../models/Course.js";

export const coursesRouter = Router();

coursesRouter.get("/", async (_request, response, next) => {
  if (mongoose.connection.readyState !== 1) {
    response.status(503).json({ error: "Database is not connected." });
    return;
  }

  try {
    const courses = await Course.find({ published: true })
      .select("title slug summary category level price currency")
      .sort({ title: 1 })
      .lean();
    response.json({ data: courses });
  } catch (error) {
    next(error);
  }
});
