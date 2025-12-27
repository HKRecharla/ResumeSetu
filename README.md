# ResumeSetu

> Fix. Improve. Download.

A guided resume assistant for students, freshers, and professionals. Create professional resumes without design skills.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. **Install all dependencies:**
```bash
npm run install:all
```

Or manually:
```bash
# Root
npm install

# Client
cd client && npm install

# Server
cd ../server && npm install
```

2. **Start development servers:**
```bash
npm run dev
```

This starts:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Individual Commands

```bash
# Start only frontend
npm run dev:client

# Start only backend
npm run dev:server

# Build for production
npm run build
```

## 📁 Project Structure

```
resumesetu/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   └── steps/      # Builder step components
│   │   ├── screens/        # Page components
│   │   ├── context/        # React contexts
│   │   ├── hooks/          # Custom hooks
│   │   ├── data/           # Static data (skills, cities, etc.)
│   │   └── utils/          # Utility functions
│   └── index.html
├── server/                 # Express backend
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   └── index.js
└── shared/                 # Shared constants
    └── constants.js
```

## ✨ Features

### User Flows
1. **No Resume (Fresher)** - Create resume from scratch with guided forms
2. **Fix Resume** - Upload and get AI-powered improvement suggestions
3. **Improve Resume** - Add new experience or skills
4. **Convert Format** - Change layout or style (Premium)

### Key Features
- ✅ Checkbox-based skill selection (minimal typing)
- ✅ Multi-language UI (English, Hindi, Telugu)
- ✅ ATS-friendly templates
- ✅ Free tier with 2 downloads
- ✅ Premium features unlock

## 🔧 Configuration

### Environment Variables

Create `.env` files as needed:

**client/.env**
```
VITE_API_URL=http://localhost:5000
```

**server/.env**
```
PORT=5000
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
```

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/parse-resume` | Parse uploaded resume |
| POST | `/api/analyze-resume` | Get improvement suggestions |
| POST | `/api/create-order` | Create payment order |
| POST | `/api/verify-payment` | Verify payment |

## 🎨 Customization

### Adding Skills
Edit `client/src/data/skillOptions.js`

### Adding Cities
Edit `client/src/data/cityOptions.js`

### Adding Translations
Edit `client/src/data/translations.js`

## 📦 Production Build

```bash
# Build frontend
cd client && npm run build

# Output in client/dist/
```

## 🔜 TODO

- [ ] PDF generation with @react-pdf/renderer
- [ ] Razorpay payment integration
- [ ] Resume parser (pdf-parse, mammoth)
- [ ] AI-powered content suggestions
- [ ] More templates

## 📄 License

MIT License

---

Built with ❤️ for job seekers across India
