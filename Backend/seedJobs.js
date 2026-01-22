import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { Job } from "./models/job.model.js";
import { Company } from "./models/company.model.js";
import { User } from "./models/user.model.js";
import jobsData from "./seedData.js";
import connectDB from "./utils/db.js";

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log("MongoDB connected successfully");

    // Get a sample recruiter user (you need at least one recruiter in the database)
    const recruiter = await User.findOne({ role: "Recruiter" });
    if (!recruiter) {
      console.error("❌ No recruiter found. Please create a recruiter account first.");
      process.exit(1);
    }

    // Get a sample company (you need at least one company in the database)
    const company = await Company.findOne();
    if (!company) {
      console.error("❌ No company found. Please create a company first.");
      process.exit(1);
    }

    console.log(`Using Recruiter: ${recruiter.fullname}`);
    console.log(`Using Company: ${company.name}`);

    // Clear existing jobs (optional - comment out if you want to keep them)
    // await Job.deleteMany({});
    // console.log("Cleared existing jobs");

    // Add recruiter ID and company ID to each job
    const jobsWithRelations = jobsData.map((job) => ({
      ...job,
      created_by: recruiter._id,
      company: company._id,
    }));

    // Insert jobs into database
    const createdJobs = await Job.insertMany(jobsWithRelations);
    console.log(`✅ Successfully created ${createdJobs.length} jobs!`);

    createdJobs.forEach((job) => {
      console.log(`   • ${job.title} - ${job.location}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
