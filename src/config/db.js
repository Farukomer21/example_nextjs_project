import { PrismaClient } from "@prisma/client";
import "dotenv/config";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"]
})

const connectDb = async () => {
    try {
        await prisma.$connect();
        console.log("Connected to the Db via prisma")
    } catch (e) {
        console.log(`An error occurred at DB connection : ${e.message}`)
        process.exit(1);
    }
}

const disconnectDb = async () => {
    await prisma.$disconnect();
}

export { prisma, connectDb, disconnectDb }