import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import { Profile } from "./models/Profile.js";
import { Project } from "./models/Project.js";
import { Experience } from "./models/Experience.js";
import { Education } from "./models/Education.js";
import { Skill } from "./models/Skill.js";
import { Admin } from "./models/Admin.js";
import {
  seedProfile,
  seedProjects,
  seedExperiences,
  seedEducation,
  seedSkills,
} from "./data/seedData.js";

async function seed() {
  try {
    await connectDB();

    await Profile.findOneAndUpdate(
      { slug: "primary" },
      { $set: seedProfile },
      { upsert: true, new: true }
    );

    for (const proj of seedProjects) {
      await Project.findOneAndUpdate(
        { slug: proj.slug },
        { $set: proj },
        { upsert: true, new: true }
      );
    }

    await Experience.deleteMany({});
    await Experience.insertMany(seedExperiences);

    await Education.deleteMany({});
    await Education.insertMany(seedEducation);

    for (const skill of seedSkills) {
      await Skill.findOneAndUpdate(
        { category: skill.category },
        { $set: skill },
        { upsert: true, new: true }
      );
    }

    const adminEmail = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD || "";
    if (!adminEmail || !adminPassword) {
      throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in Backend/.env before seeding.");
    }
    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await Admin.findOneAndUpdate(
      { email: adminEmail },
      {
        $set: {
          email: adminEmail,
          name: "Rajendra Chauhan",
          role: "admin",
          passwordHash,
        },
      },
      { upsert: true, new: true }
    );

    console.log("[backend] Seed complete:");
    console.log("  - Profile: 1");
    console.log(`  - Projects: ${seedProjects.length}`);
    console.log(`  - Experiences: ${seedExperiences.length}`);
    console.log(`  - Education: ${seedEducation.length}`);
    console.log(`  - Skill Categories: ${seedSkills.length}`);
    console.log(`  - Admin Account: ${adminEmail}`);
  } catch (err) {
    console.error("[backend] Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();

