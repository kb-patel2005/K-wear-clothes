import { products } from "@/components/data/products";
import Product from "@/models/Product";
import { config } from "dotenv";
import mongoose from "mongoose";

config({ path: ".env" });

async function seedProducts() {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(uri);

    const result = await Product.bulkWrite(
      products.map((product) => ({
        updateOne: {
          filter: { id: product.id },
          update: { $set: product },
          upsert: true,
        },
      }))
    );

    console.log("Products processed:", products.length);
    console.log("Inserted:", result.upsertedCount);
    console.log("Updated:", result.modifiedCount);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();