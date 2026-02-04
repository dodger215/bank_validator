import { Server, Socket } from "socket.io";
import { Server as HttpServer } from "http";
import { getBanks, getBank, validateAccountNumber } from "./controller/bank.js";

export const setupSocket = (server: HttpServer) => {
    const io = new Server(server, {
        cors: {
            origin: "*",
        },
    });

    io.on("connection", (socket: Socket) => {
        console.log(`New client connected: ${socket.id}`);

        socket.on("get_banks", async () => {
            try {
                const banks = await getBanks();
                socket.emit("banks_list", banks);
            } catch (error: any) {
                socket.emit("error", { message: error.message });
            }
        });

        socket.on("get_bank", async (identifier: string) => {
            try {
                const bank = await getBank(identifier);
                socket.emit("bank_details", bank);
            } catch (error: any) {
                socket.emit("error", { message: error.message });
            }
        });

        socket.on("validate_account", async (data: { account_number: string; bank_identifier: string }) => {
            const { account_number, bank_identifier } = data;
            try {
                const validationResponse = await validateAccountNumber(account_number, bank_identifier);
                socket.emit("validation_result", validationResponse);
            } catch (error: any) {
                socket.emit("error", { message: error.message });
            }
        });

        socket.on("disconnect", () => {
            console.log(`Client disconnected: ${socket.id}`);
        });
    });

    return io;
};
