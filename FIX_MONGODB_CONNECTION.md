# Fix MongoDB Connection - Quick Guide

## ⚡ Fastest Solution: Fix MongoDB Atlas IP Whitelist

Your places are already in MongoDB Atlas, you just need to allow your IP to connect!

### Steps:

1. **Go to MongoDB Atlas:**
   - Visit: https://cloud.mongodb.com/
   - Sign in to your account

2. **Navigate to Network Access:**
   - Click "Network Access" in the left sidebar (under Security)
   - Or go directly to: https://cloud.mongodb.com/v2#/security/network/whitelist

3. **Add Your IP Address:**
   - Click the green "Add IP Address" button
   - Choose one of these options:
     - **Option A (Recommended for Development):** Click "Add Current IP Address" - this automatically detects your IP
     - **Option B (Easier but less secure):** Enter `0.0.0.0/0` to allow all IPs (only for development!)

4. **Confirm:**
   - Click "Confirm"
   - Wait 1-2 minutes for changes to take effect

5. **Restart Backend:**
   - Stop the current backend (Ctrl+C in terminal)
   - Run: `cd backend && npm run dev`
   - You should see: `[database] MongoDB connected` ✅

6. **Verify:**
   - Your places should now appear in the frontend!
   - Check: http://localhost:5000/api/places

---

## Alternative: Install Local MongoDB

If you prefer local MongoDB, see `backend/setup-local-mongodb.md` for instructions.

**Note:** Local setup takes longer (download + install), while fixing Atlas takes ~2 minutes!

