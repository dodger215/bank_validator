import { configService } from "../service/config.js";

interface Bank {
  name: string;
  slug: string;
  code: string;
  longcode: string;
  gateway: string | null;
  pay_with_bank: boolean;
  active: boolean;
  is_deleted: boolean;
  country: string;
  currency: string;
  type: string | null;
  createdAt: string;
  updatedAt: string;
}

export const getBanks = async () => {
  try {
    const response = await configService.get("/bank?country=ghana");
    return response.data;
  } catch (error) {
    throw new Error(`Error fetching banks: ${error}`);
  }
}

export const getBankByCode = async (code: string) => {
  try {
    const banksResponse = await getBanks();
    const banks: Bank[] = banksResponse.data;
    const bank = banks.find((b) => b.code === code);
    if (!bank) {
      throw new Error(`Bank with code ${code} not found`);
    }
    return bank;
  } catch (error) {
    throw new Error(`Error fetching bank with code ${code}: ${error}`);
  }
}

export const getBank = async (identifier: string) => {
  try {
    const banksResponse = await getBanks();
    const banks: Bank[] = banksResponse.data;
    const bank = banks.find((b) => b.code === identifier || b.slug === identifier);
    if (!bank) {
      throw new Error(`Bank with identifier ${identifier} not found`);
    }
    return bank;
  } catch (error) {
    throw new Error(`Error fetching bank with identifier ${identifier}: ${error}`);
  }
}

export const validateAccountNumber = async (accountNumber: string, bankIdentifier: string) => {
  try {
    const bankData = await getBank(bankIdentifier);
    const bankCode = bankData.code;
    if (!bankCode) {
      throw new Error(`Bank code not found for identifier ${bankIdentifier}`);
    }
    const response = await configService.get(`/bank/resolve?account_number=${accountNumber}&bank_code=${bankCode}`);
    return response.data;
  } catch (error) {
    throw new Error(`Error validating account number: ${error}`);
  }
}


