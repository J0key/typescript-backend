import { Request, Response } from "express";
import { prisma } from "../app/database";
import { DataRequest, DataResponse } from "../model/data.model";

export const getData = async (req: Request, res: Response) => {
  try {
    const data = await prisma.data.findMany();

    const response: DataResponse[] = data
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
};

export const createData = async (req: Request, res: Response) => {
  try {
    const request: DataRequest = req.body
    const data = await prisma.data.create({
      data: request,
    });

    const response: DataResponse = data
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: "Failed to create data" });
  }
};