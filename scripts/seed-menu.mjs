// Loads src/data/menu-seed.json into MongoDB directly.
// Usage: npm run seed
// Requires DB_URL to be set in .env (see .env.example).

import "dotenv/config";
import mongoose from "mongoose";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import NewListing from "../src/models/NewListing.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function seed() {
  const dbUrl = process.env.DB_URL;
  if (!dbUrl) {
    console.error("DB_URL is not set. Add it to your .env file first.");
    process.exit(1);
  }

  const menuData = JSON.parse(
    readFileSync(join(__dirname, "../src/data/menu-seed.json"), "utf-8")
  );

  await mongoose.connect(dbUrl);
  await NewListing.deleteMany({});
  const inserted = await NewListing.insertMany(menuData);

  console.log(`Listings replaced: ${inserted.length} listings seeded.`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
