require("dotenv").config();

const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing");

const dbUrl = process.env.ATLASDB_URL;

async function initDB() {
  try {
    await mongoose.connect(dbUrl);
    console.log("✅ Connected to Atlas");

    await Listing.deleteMany({});

    const ownerId = new mongoose.Types.ObjectId(
      "6a55df0a01862240fc2e26f4"
    );

    const data = initData.data.map((obj) => ({
      ...obj,
      owner: ownerId,
    }));

    const result = await Listing.insertMany(data);

    console.log(`✅ Inserted ${result.length} listings`);

    await mongoose.connection.close();
    console.log("Database closed");
  } catch (err) {
    console.error(err);
  }
}

initDB();