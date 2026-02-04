import { getBank, getBankByCode, getBanks, validateAccountNumber } from "../controller/bank.js";
import express, { Router } from "express";
import type { Request, Response } from "express";

const router = Router();

interface errorResponse {
  status: boolean;
  message: string;
}

type error = Error | errorResponse;


router.get("/banks", async (req: Request, res: Response) => {
  try {
    const banks = await getBanks();
    res.json(banks);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/banks/:identifier", async (req: Request, res: Response) => {
  const { identifier } = req.params;
  if (typeof identifier !== "string") {
    return res.status(400).json({ error: "identifier is required and must be a string." });
  }
  try {
    const bank = await getBank(identifier as string);
    res.json(bank);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/bank/validate", async (req: Request, res: Response) => {
  const { account_number, bank_identifier } = req.query;
  if (typeof account_number !== "string" || typeof bank_identifier !== "string") {
    return res.status(400).json({ error: "account_number and bank_identifier are required query parameters." });
  }
  try {
    const validationResponse = await validateAccountNumber(account_number as string, bank_identifier as string);
    res.json(validationResponse);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;