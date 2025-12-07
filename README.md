# Environment Game App

An educational web application for kids to learn about waste management and renewable energy through interactive drag-and-drop games.

## Features

- **Game 1: Waste Sorting Challenge** - Sort different types of waste into correct bins (Green, Red, Black)
- **Game 2: Renewable Energy Challenge** - Learn about solar, wind, and hydro power
- User registration with name, age, and school
- Score tracking and progress saving
- Responsive design for desktop, tablet, and mobile

## Tech Stack

- **Frontend**: React, HTML, CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Package Manager**: npm

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm

## Installation

1. Clone or navigate to the project directory:
```bash
cd env@2025
```

2. Install root dependencies:
```bash
npm install
```

3. Install client dependencies:
```bash
cd client
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

4. Copy images to public folder:
   - Copy all images from `assests/` folder to `client/public/assests/` folder
   - Make sure the folder structure is: `client/public/assests/`

5. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/environment-game
   PORT=5000
   ```

## Running the Application

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

Or run them separately:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
env@2025/
├── client/                 # React frontend
│   ├── public/
│   │   └── assests/        # Game images (copy from root assests/)
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   └── index.js
├── assests/                # Original images folder
├── package.json
└── README.md
```

## Game Rules

### Waste Sorting Game
- **Green Bin**: Wet/Biodegradable waste (e.g., Banana peel)
- **Red Bin**: Hazardous/Biomedical waste (e.g., Needles, Acid containers)
- **Black Bin**: Dry/Non-biodegradable waste (e.g., Coke can)
- **Scoring**: +10 points for correct drop, -2 points for wrong drop

### Renewable Energy Game
- Drag solar panel, windmill, and hydro power to power the factory
- Complete 3 levels sequentially
- **Scoring**: +10 points for each correct placement

## API Endpoints

- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user score and progress
- `POST /api/games/progress` - Save game progress

## Notes

- Make sure MongoDB is running before starting the server
- Images should be copied to `client/public/assests/` for the app to work correctly
- The app uses React Router for navigation
- All game progress is saved to MongoDB

## Troubleshooting

1. **Images not loading**: Make sure images are in `client/public/assests/` folder
2. **MongoDB connection error**: Check your MongoDB connection string in `.env` file
3. **Port already in use**: Change the PORT in `.env` file or kill the process using the port

## License

ISC



