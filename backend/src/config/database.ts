import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaMssql } from "@prisma/adapter-mssql";

const adapter = new PrismaMssql({
  server: "Lias",
  port: 1433,
  database: "MaintenanceDB",
  authentication: {
    type: "default",
    options: {
      userName: "prisma_user",
      password: "Prisma@123456",
    },
  },
  options: {
    trustServerCertificate: true,
    encrypt: false,
  },
});

const prisma = new PrismaClient({ adapter });

export default prisma;
