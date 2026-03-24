# BIDWISE - Mac Terminal Commands

**Copy and paste these commands one at a time into your Mac Terminal.**

---

## STEP 1: Navigate to Your Projects Folder

```bash
cd ~/Downloads
```

Or if you prefer a different location:

```bash
cd ~/Desktop
```

---

## STEP 2: Download the Project

**Option A: If you have Git installed**

```bash
git clone <paste-your-github-url-here>
cd bidwise-hackathon-project
```

**Option B: If you downloaded the ZIP file**

```bash
unzip bidwise-hackathon-project.zip
cd bidwise-hackathon-project
```

**Option C: If you copied the folder manually**

```bash
cd bidwise-hackathon-project
```

---

## STEP 3: Install Node.js (If Not Already Installed)

Check if you have Node.js:

```bash
node --version
```

If you get an error or version < 16, install Node.js:

```bash
# Using Homebrew (recommended)
brew install node

# OR download from https://nodejs.org/ (LTS version)
```

Verify installation:

```bash
node --version
npm --version
```

---

## STEP 4: Install Project Dependencies

```bash
npm install
```

This will take 2-5 minutes. You'll see lots of text - this is normal.

---

## STEP 5: Create Environment File

Copy the example file:

```bash
cp .env.local.example .env.local
```

---

## STEP 6: Edit the Environment File

Open the file in your default editor:

```bash
nano .env.local
```

You'll see:
```
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

Replace `sk-ant-xxxxx` with your actual API key from https://console.anthropic.com/

**To edit in nano:**
1. Position cursor at the end of `sk-ant-xxxxx`
2. Delete the `xxxxx` part (use Delete key)
3. Type your actual API key
4. Press `Control + X`
5. Press `Y` to save
6. Press `Enter` to confirm

**Tip:** If nano is confusing, use a text editor instead:

```bash
open -a TextEdit .env.local
```

Then save and close.

---

## STEP 7: Start the Development Server

```bash
npm run dev
```

You'll see output like:

```
> bidwise-hackathon@0.1.0 dev
> next dev

▲ Next.js 14.0.0
- Local:        http://localhost:3000
```

---

## STEP 8: Open in Your Browser

Open a new Terminal tab (or just open your browser):

```bash
open http://localhost:3000
```

Or manually go to: **http://localhost:3000**

---

## STEP 9: Test the Demo

1. Click **"Start New RFP Response"**
2. Click **"Use Demo RFP"** (pre-loads sample data)
3. Click **"Create Project & Analyze"**
4. Wait 30 seconds for Claude
5. Click through the tabs to see generated content
6. Click **"Export to Word"** to download

---

## If Something Goes Wrong

### "command not found: npm"

```bash
# Check Node.js is installed
node --version

# If error, install Node.js from https://nodejs.org/
# Then restart Terminal and try again
```

### "npm ERR! 404"

```bash
# Try again, might be a network issue
npm install
```

### "ANTHROPIC_API_KEY is not set"

```bash
# Check your .env.local file
cat .env.local

# You should see your API key
# If not, edit again:
nano .env.local
```

### "Port 3000 already in use"

```bash
# Use a different port
npm run dev -- -p 3001

# Then visit http://localhost:3001
```

### "Cannot find module"

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

---

## Stopping the Server

In Terminal where `npm run dev` is running:

```bash
# Press Control + C
```

---

## Quick Reference (Copy & Paste)

**Everything in one go (after extracting project):**

```bash
cd bidwise-hackathon-project
npm install
cp .env.local.example .env.local
# Now edit .env.local and add your API key
npm run dev
# Visit http://localhost:3000
```

---

## Useful Terminal Commands

### Check Node version
```bash
node --version
```

### Check NPM version
```bash
npm --version
```

### List files in current folder
```bash
ls -la
```

### Go back one folder
```bash
cd ..
```

### See current folder path
```bash
pwd
```

### Open current folder in Finder
```bash
open .
```

---

## For the Presentation

When you're ready to demo:

1. **Open Terminal**
2. **Navigate to project folder:**
   ```bash
   cd path/to/bidwise-hackathon-project
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Open browser to http://localhost:3000**

5. **Ready to demo!**

---

## Building for Production

When ready to submit/deploy:

```bash
npm run build
npm start
```

---

## Extra: View Environment File

```bash
cat .env.local
```

This shows the contents of your environment file (to verify API key is there).

---

## Still Stuck?

If Terminal gives you an error, copy the ENTIRE error message and paste it in this chat. I'll help you fix it immediately.

**You've got this!** Terminal is your friend. 💪
