// src/lib/db.ts (CJS)
export {}; // ✅ keep module scope

const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();

module.exports = { db };
