import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/rajendra_portfolio";

  mongoose.set("strictQuery", true);

  mongoose.connection.on("connected", () => {
    isConnected = true;
    console.log(`[backend] MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  });

  mongoose.connection.on("disconnected", () => {
    isConnected = false;
    console.warn("[backend] MongoDB disconnected");
  });

  mongoose.connection.on("error", (err) => {
    isConnected = false;
    console.error("[backend] MongoDB error:", err.message);
  });

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });
}

export function getDBStatus() {
  const stateMap = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return {
    connected: isConnected && mongoose.connection.readyState === 1,
    state: stateMap[mongoose.connection.readyState] || "unknown",
    database: mongoose.connection.name || null,
  };
}

