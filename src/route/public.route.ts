import { Router } from "express";
import { createData, getData } from "../controller/data.controller";
import { createTestimonial, getListTestimonial } from "../controller/testimonial.controller";

const publicRouter = Router();

publicRouter.get("/api/data", getData);
publicRouter.post("/api/data", createData);

publicRouter.get("/api/testimonials", getListTestimonial);
publicRouter.post("/api/testimonials", createTestimonial);

export default publicRouter;
