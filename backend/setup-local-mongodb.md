# Setting Up Local MongoDB on Windows

## Quick Setup (Recommended)

### Option A: MongoDB Community Edition (Full Installation)

1. **Download MongoDB Community Edition:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download and run the installer

2. **Installation Steps:**
   - Choose "Complete" installation
   - Install as a Windows Service (recommended)
   - Install MongoDB Compass (optional GUI tool)

3. **Verify Installation:**
   - MongoDB should start automatically as a Windows service
   - Check service status: `Get-Service MongoDB`

4. **Update .env file:**
   - Change `MONGO_URI` to: `mongodb://localhost:27017/hangoutx`

### Option B: MongoDB Portable (No Installation)

1. **Download MongoDB Community Edition (ZIP):**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows, ZIP package
   - Extract to: `C:\mongodb`

2. **Create Data Directory:**
   ```powershell
   mkdir C:\data\db
   ```

3. **Start MongoDB:**
   ```powershell
   cd C:\mongodb\bin
   .\mongod.exe --dbpath C:\data\db
   ```

4. **Update .env file:**
   - Change `MONGO_URI` to: `mongodb://localhost:27017/hangoutx`

## After Setup

1. Restart your backend: `npm run dev`
2. Run the seed script: `npm run seed`
3. Your places should now appear in the frontend!

