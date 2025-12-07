# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. **Copy Images**
   - Copy all files from `assests/` folder to `client/public/assests/` folder
   - You can do this manually or use the command below:

   **Windows (PowerShell):**
   ```powershell
   Copy-Item -Path "assests\*" -Destination "client\public\assests\" -Recurse
   ```

   **Mac/Linux:**
   ```bash
   cp -r assests/* client/public/assests/
   ```

3. **Set up MongoDB**
   - Make sure MongoDB is installed and running
   - Or use MongoDB Atlas (cloud)
   - Create a `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/environment-game
   PORT=5000
   ```

4. **Start the Application**
   ```bash
   npm run dev
   ```

   This will start both the backend (port 5000) and frontend (port 3000).

## Image Files Required

Make sure these images are in `client/public/assests/`:

### Waste Sorting Game:
- `2-removebg-preview.png` (Syringe)
- `3-removebg-preview.png` (Banana)
- `4-removebg-preview.png` (Can)
- `5-removebg-preview.png` (Acid)
- `6-removebg-preview.png` (Red bin frown)
- `7-removebg-preview.png` (Green bin frown / Battery)
- `8-removebg-preview.png` (Black bin frown)
- `9-removebg-preview.png` (No symbol)
- `80.jpg` (Normal bins image)

### Renewable Energy Game:
- `fe.jpg` (Factory background - stage 1)
- `3.jpg` (After solar panel)
- `4-removebg-preview (1).png` (Solar panel)
- `WhatsApp Image 2025-12-06 at 17.42.24_e43fdfd8.jpg` (Stage 2 background)
- `45.jpg` (After windmill)
- `6-removebg-preview (2).png` (Windmill)
- `WhatsApp Image 2025-12-06 at 17.42.24_4f814cb8.jpg` (Stage 3 background)
- `67.jpg` (Final image)
- `56-removebg-preview.png` (Hydro power)

## Troubleshooting

- **Images not showing**: Make sure images are in `client/public/assests/` (not `assets`)
- **MongoDB error**: Check if MongoDB is running: `mongod` or check your connection string
- **Port in use**: Change PORT in `.env` file



