# GetHired - Seed Data Guide

This directory contains sample job data to populate your GetHired database.

## Files Included

1. **seedData.js** - Contains 10 job entries across different domains
2. **seedJobs.js** - Script to insert the seed data into MongoDB

## Job Data Overview

The seed data includes 10 jobs across the following domains:

1. **Senior Frontend Developer** - React/Vue, TypeScript, 5+ years, Bangalore, 25 LPA, 3 positions
2. **Backend Engineer (Node.js)** - Node.js/Express, MongoDB, 3+ years, Delhi, 22 LPA, 2 positions
3. **Full Stack Developer (MERN)** - MERN stack, JavaScript, 2+ years, Mumbai, 18 LPA, 4 positions
4. **Data Scientist** - Python/R, ML/TensorFlow, 4+ years, Hyderabad, 24 LPA, 2 positions
5. **DevOps Engineer** - AWS/GCP/Azure, Docker/Kubernetes, 3+ years, Pune, 21 LPA, 2 positions
6. **UX/UI Designer** - Figma/Adobe XD, Design principles, 3+ years, Bangalore, 16 LPA, 2 positions
7. **Product Manager** - Product strategy, Analytics, 4+ years, Bangalore, 26 LPA, 1 position
8. **QA Engineer** - Test Automation, Selenium/Jest, 2+ years, Chennai, 14 LPA, 3 positions
9. **Cybersecurity Engineer** - Security, Penetration testing, 3+ years, Gurgaon, 23 LPA, 1 position
10. **ML Engineer / AI Specialist** - TensorFlow/PyTorch, NLP/CV, 4+ years, Bangalore, 27 LPA, 2 positions

## Prerequisites

Before running the seed script, make sure:

1. **MongoDB is running**
   ```bash
   mongod
   ```

2. **At least one Recruiter account exists** in your database
   - If not, create one through the registration page (register as "Recruiter" role)

3. **At least one Company exists** in your database
   - If not, log in as recruiter and create a company from the dashboard

## How to Use

### Step 1: Navigate to Backend Directory
```bash
cd /Users/nitinsingh/Desktop/JOB-PORTAL/Backend
```

### Step 2: Run the Seed Script
```bash
node seedJobs.js
```

### Step 3: Expected Output
```
MongoDB connected successfully
Using Recruiter: [Recruiter Name]
Using Company: [Company Name]
✅ Successfully created 10 jobs!
   • Senior Frontend Developer - Bangalore, India
   • Backend Engineer (Node.js) - Delhi, India
   • Full Stack Developer (MERN) - Mumbai, India
   • Data Scientist - Hyderabad, India
   • DevOps Engineer - Pune, India
   • UX/UI Designer - Bangalore, India
   • Product Manager - Bangalore, India
   • QA Engineer / Test Automation - Chennai, India
   • Cybersecurity Engineer - Gurgaon, India
   • ML Engineer / AI Specialist - Bangalore, India
```

## Important Notes

- The script automatically assigns all jobs to the first recruiter and company in the database
- Each job includes realistic requirements, salary ranges (in LPA), and experience levels
- To modify salary, location, or other details, edit `seedData.js` before running the seed script
- If you want to clear existing jobs before seeding, uncomment the `Job.deleteMany({})` line in `seedJobs.js`

## Accessing Your Jobs

After seeding, you can:

1. **Browse Jobs** - Visit `/Browse` or `/Jobs` page to see all seeded jobs
2. **Apply to Jobs** - As a Student user, apply to any job
3. **View Applications** - As a Recruiter, view all applications for your company's jobs
4. **Edit Jobs** - As a Recruiter, modify job details from the admin panel

## Troubleshooting

**Error: "No recruiter found"**
- Solution: Register a new account with "Recruiter" role first

**Error: "No company found"**
- Solution: Log in as recruiter and create a company from `/admin/companies/create`

**Error: "MongoDB connection failed"**
- Solution: Ensure MongoDB is running and `MONGODB_URI` in `.env` is correct
