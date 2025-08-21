import { Request, Response } from "express";
import { prisma } from "../app/database";
import { TestimonialRequest, TestimonialResponse } from "../model/testimonial.model";

export const getListTestimonial = async (req: Request, res: Response) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: {
        updated_at: "desc",
      },
    });
    const response: TestimonialResponse[] = testimonials
    res.json(response);
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: "Failed to fetch data" });
  }
};

export const createTestimonial = async (req: Request, res: Response) => {
  try {
    const request: TestimonialRequest = req.body
    const testimonials = await prisma.testimonial.create({
      data: request
    })

    const response: TestimonialResponse = testimonials
    res.json(response);
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: "Failed to create data" });
  }
};