import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

if (process.env.NODE_ENV === 'test') {
  dotenv.config({ path: '.env.test' });
}

export const prisma = new PrismaClient();
