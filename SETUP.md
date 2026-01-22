# GetHired - Setup & Installation Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16.0.0 or higher)
- **npm** or **yarn** (comes with Node.js)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git**

## 🚀 Installation Steps

### 1. Clone the Repository
```bash
git clone https://github.com/nitinsingh/GetHired.git
cd GetHired
```

### 2. Backend Setup

#### Navigate to Backend Directory
```bash
cd Backend
```

#### Install Dependencies
```bash
npm install
```

#### Create Environment File
Copy the `.env.example` file to `.env` and fill in your credentials:
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
PORT=5011
MONGODB_URI=mongodb://127.0.0.1:27017/jobportal
JWT_SECRET=your_secure_jwt_secret_key

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

#### Start MongoDB
```bash
mongod
```

#### Run Backend Server
```bash
npm run dev
```
Server will start on `http://localhost:5011`

### 3. Frontend Setup

#### Open New Terminal & Navigate to Frontend
```bash
cd Frontend
```

#### Install Dependencies
```bash
npm install
```

#### Create Environment File (Optional)
```bash
cp .env.example .env
```

#### Start Frontend Development Server
```bash
npm run dev
```
Frontend will start on `http://localhost:5173`

## 📦 Seeding Sample Data

To populate the database with sample jobs:

```bash
cd Backend
node seedJobs.js
```

**Prerequisites for seeding:**
- MongoDB must be running
- At least one Recruiter account must exist
- At least one Company must be created

## 🔐 Environment Variables

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5011 |
| MONGODB_URI | MongoDB connection string | mongodb://127.0.0.1:27017/jobportal |
| JWT_SECRET | JWT signing secret | your_secret_key |
| CLOUD_NAME | Cloudinary cloud name | your_cloud_name |
| CLOUD_API | Cloudinary API key | your_api_key |
| API_SECRET | Cloudinary API secret | your_api_secret |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API base URL | http://localhost:5011 |

## 🔓 Getting Cloudinary Credentials

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Go to Dashboard → Settings → API Keys
3. Copy your Cloud Name, API Key, and API Secret
4. Add them to `.env`

## 📱 Default Test Accounts

After registration, you can create accounts with different roles:
- **Student** - Browse and apply for jobs
- **Recruiter** - Post jobs and manage applications

## 🛠️ Available Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `node seedJobs.js` - Seed 10 sample jobs

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📂 Project Structure

```
GetHired/
├── Backend/
│   ├── controllers/        # Request handlers
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── utils/             # Helper functions
│   ├── index.js           # Entry point
│   ├── seedData.js        # Sample job data
│   ├── seedJobs.js        # Seed script
│   └── .env.example       # Environment template
├── Frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom hooks
│   │   ├── redux/         # Redux store
│   │   ├── utils/         # Helper functions
│   │   ├── App.jsx        # Main app
│   │   └── main.jsx       # Entry point
│   └── .env.example       # Environment template
├── .gitignore             # Git ignore rules
├── README.md              # Project overview
└── SETUP.md              # This file
```

## 🔍 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env` is correct
- Try: `mongod --dbpath /path/to/data`

### Port Already in Use
```bash
# Kill process on port 5011 (macOS/Linux)
lsof -i :5011 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Or change PORT in .env
```

### Cloudinary Upload Error
- Verify Cloudinary credentials in `.env`
- Check image file size (< 5MB)
- Ensure file is valid image format

### CORS Error
- Frontend URL must match `corsOptions` in `Backend/index.js`
- Default: `http://localhost:5173`

### No Jobs Appearing
- Run: `node seedJobs.js`
- Verify recruiter and company exist
- Check MongoDB connection

## 📚 API Documentation

### User Endpoints
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - User login
- `POST /api/user/logout` - User logout
- `POST /api/user/profile/update` - Update profile

### Job Endpoints
- `GET /api/job/get` - Get all jobs
- `GET /api/job/get/:id` - Get job by ID
- `POST /api/job/post` - Create new job (Recruiter only)

### Company Endpoints
- `GET /api/company/get` - Get all companies
- `POST /api/company/register` - Register company (Recruiter only)

### Application Endpoints
- `POST /api/application/apply` - Apply for job
- `GET /api/application/get` - Get user applications

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 💬 Support

For issues or questions:
- Open an issue on GitHub
- Check existing documentation
- Review API documentation

## 🎉 Happy Coding!

Feel free to reach out if you have any questions or suggestions.
