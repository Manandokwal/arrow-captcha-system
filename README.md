# 🎯 Arrow CAPTCHA System

An interactive full-stack CAPTCHA system using rotatable arrows for human verification. Built with vanilla JavaScript and Node.js/Express.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)

## 🌟 Features

- 🎨 **Interactive Arrow Rotation** - Smooth rotation using keyboard, mouse drag, or buttons
- 🔒 **Server-Side Validation** - All verification happens on the backend for security
- ⏱️ **Time-Limited Challenges** - 60-second expiration with attempt tracking
- 🛡️ **Security Features** - CORS, rate limiting, session tokens, replay attack prevention
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎚️ **Multiple Difficulty Levels** - Easy, Medium, and Hard modes

## 🚀 Demo

Experience an interactive alternative to traditional text-based CAPTCHAs with smooth arrow rotation and real-time validation.

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript
- SVG Graphics

### Backend
- Node.js
- Express.js
- CORS middleware
- UUID for session management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)
- A modern web browser

## 💻 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Manandokwal/arrow-captcha-system.git
cd arrow-captcha-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
CHALLENGE_TIMEOUT=60000
MAX_ATTEMPTS=5
ANGLE_TOLERANCE=5
RATE_LIMIT_WINDOW=60000
RATE_LIMIT_MAX_REQUESTS=10
```

Start the backend server:
```bash
npm run dev
```

You should see: `🚀 Arrow CAPTCHA Server running on http://localhost:5000`

### 3. Frontend Setup
```bash
cd ../frontend
```

**Option A**: Open `index.html` directly in your browser

**Option B**: Use Live Server extension in VS Code
- Right-click on `index.html`
- Select "Open with Live Server"

## 🎮 Usage

1. **Start the backend server** (must be running on port 5000)
2. **Open the frontend** in your browser
3. **Rotate the arrow** using:
   - **Arrow Keys**: ← → for ±15° rotations
   - **Mouse Drag**: Click and drag the arrow
   - **Buttons**: Use the rotate left/right buttons
4. **Match the target direction** shown in the instructions
5. **Click "Verify"** to check your answer
6. **Success or retry** - you get 5 attempts per challenge

## 📁 Project Structure

```
arrow-captcha-system/
├── backend/
│   ├── server.js          # Express server with API routes
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables (not in git)
├── frontend/
│   ├── index.html        # Main HTML file
│   ├── css/
│   │   └── style.css    # Styling and animations
│   └── js/
│       ├── main.js      # Main application logic
│       ├── arrow.js     # Arrow rotation handler
│       ├── api.js       # API communication
│       └── ui.js        # UI state management
├── .gitignore
├── LICENSE
└── README.md
```

## 🔌 API Endpoints

### Generate New Challenge
```http
POST /api/captcha/generate
Content-Type: application/json

{
  "difficulty": "medium"
}
```

**Response:**
```json
{
  "success": true,
  "sessionId": "uuid-string",
  "difficulty": "medium",
  "message": "Rotate the arrow to point RIGHT"
}
```

### Verify Answer
```http
POST /api/captcha/verify
Content-Type: application/json

{
  "sessionId": "uuid-string",
  "userAngle": 90
}
```

**Response (Success):**
```json
{
  "success": true,
  "verified": true,
  "message": "Challenge verified successfully!",
  "token": "verification-token"
}
```

### Get Session Info
```http
GET /api/captcha/session/:sessionId
```

## 🎯 Difficulty Levels

| Level | Target Angles | Description |
|-------|--------------|-------------|
| **Easy** | 0°, 90°, 180°, 270° | Four cardinal directions |
| **Medium** | 0°, 45°, 90°, 135°, 180°, 225°, 270°, 315° | Eight directions (default) |
| **Hard** | Any angle (0-360°) | Random precise angles |

## 🔐 Security Features

- ✅ Server-side validation
- ✅ Unique session tokens per challenge
- ✅ 60-second time limit per challenge
- ✅ Maximum 5 attempts per session
- ✅ Rate limiting (10 challenges/minute per IP)
- ✅ CORS protection
- ✅ ±5° tolerance for user-friendliness

## 🎨 Customization

### Change Angle Tolerance
In `backend/server.js`:
```javascript
this.tolerance = 10;  // Change from 5 to 10 degrees
```

### Modify Challenge Timeout
In `backend/.env`:
```env
CHALLENGE_TIMEOUT=120000  # 120 seconds
```

### Add Custom Difficulty
In `backend/server.js`:
```javascript
const difficulties = {
    easy: [0, 90, 180, 270],
    medium: [0, 45, 90, 135, 180, 225, 270, 315],
    custom: [0, 60, 120, 180, 240, 300],  // New level
    hard: true
};
```

## 🐛 Troubleshooting

### "Failed to load challenge" Error
- Ensure backend is running on port 5000
- Check CORS_ORIGIN in `.env` matches your frontend URL
- Verify `API_BASE_URL` in `frontend/js/api.js` is correct

### CORS Errors
- Update `CORS_ORIGIN` in `.env` to match your frontend port
- Restart the backend server after changes

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
```

## 🚀 Deployment

### Deploy Backend to Heroku
```bash
heroku create arrow-captcha-backend
heroku config:set CORS_ORIGIN=https://your-frontend-url.com
git push heroku main
```

### Deploy Frontend to Vercel/Netlify
Update `API_BASE_URL` in `frontend/js/api.js` to your deployed backend URL.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Manan Dokwal**
- GitHub: [@Manandokwal](https://github.com/Manandokwal)
- Email: manandokwal@gmail.com
- LinkedIn: [Manan Dokwal](https://linkedin.com/in/manan-dokwal)

## 🙏 Acknowledgments

- Inspired by modern CAPTCHA systems like reCAPTCHA and hCaptcha
- Built as a portfolio project to demonstrate full-stack development skills
- Thanks to the open-source community for tools and resources

## 📧 Contact

For questions or feedback, please reach out via:
- Email: manandokwal@gmail.com
- GitHub Issues: [Create an issue](https://github.com/Manandokwal/arrow-captcha-system/issues)

---

⭐ If you found this project helpful, please give it a star on GitHub!

**Made with ❤️ by Manan Dokwal for secure and engaging human verification**