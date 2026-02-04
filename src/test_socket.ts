import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("connect", () => {
    console.log("Connected to server");

    console.log("Requesting banks list...");
    socket.emit("get_banks");
});

socket.on("banks_list", (banks) => {
    console.log(`Received ${banks.data.length} banks`);
    if (banks.data.length > 0) {
        const firstBank = banks.data[0];
        console.log(`First bank: ${firstBank.name} (${firstBank.code})`);

        console.log(`Requesting details for bank: ${firstBank.slug}`);
        socket.emit("get_bank", firstBank.slug);
    }
});

socket.on("bank_details", (bank) => {
    console.log(`Received bank details: ${bank.name}`);
    socket.disconnect();
});

socket.on("error", (err) => {
    console.error("Socket error:", err);
    socket.disconnect();
});

socket.on("disconnect", () => {
    console.log("Disconnected from server");
    process.exit(0);
});

setTimeout(() => {
    console.log("Test timed out");
    socket.disconnect();
    process.exit(1);
}, 10000);
