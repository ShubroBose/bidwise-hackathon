# ⚡ BIDWISE on Mac - Just Copy & Paste

**Follow these steps exactly. Copy each line and paste into Terminal.**

---

## 1️⃣ Open Terminal

Press: **Command + Space** → Type "Terminal" → Press Enter

---

## 2️⃣ Go to Your Downloads Folder

Copy this entire line and paste into Terminal:

```bash
cd ~/Downloads
```

Press **Enter**

---

## 3️⃣ Extract the Project (if you have a ZIP file)

Copy this line:

```bash
unzip bidwise-hackathon-project.zip
```

Press **Enter**

---

## 4️⃣ Navigate Into the Project

Copy this line:

```bash
cd bidwise-hackathon-project
```

Press **Enter**

---

## 5️⃣ Check if Node.js is Installed

Copy this line:

```bash
node --version
```

Press **Enter**

You should see something like `v18.0.0` or `v20.0.0`

**If you get "command not found":**
- Download Node.js from https://nodejs.org/ (get the LTS version)
- Run the installer
- Restart Terminal
- Run `node --version` again

---

## 6️⃣ Install Dependencies

Copy this line:

```bash
npm install
```

Press **Enter**

Wait 2-5 minutes. You'll see lots of text. This is normal.

---

## 7️⃣ Create Environment File

Copy this line:

```bash
cp .env.local.example .env.local
```

Press **Enter**

---

## 8️⃣ Open Environment File to Edit

Copy this line:

```bash
nano .env.local
```

Press **Enter**

You'll see:
```
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

---

## 9️⃣ Edit in Nano

**These are the keys to press (not type):**

1. Use arrow keys to move to the end of the line
2. Delete the `xxxxx` part using Delete key
3. Type your API key (copy from https://console.anthropic.com/)
4. Press **Control + X** (hold Control, press X)
5. Press **Y** (for Yes)
6. Press **Enter** (to confirm filename)

Done! You're back at the Terminal.

---

## 🔟 Start the Server

Copy this line:

```bash
npm run dev
```

Press **Enter**

You should see:
```
▲ Next.js 14.0.0
- Local:        http://localhost:3000
```

**Keep this Terminal window open!**

---

## 1️⃣1️⃣ Open in Browser

Open a new browser tab or window and go to:

**http://localhost:3000**

You should see the BIDWISE home page!

---

## 1️⃣2️⃣ Test the Demo

1. Click **"Start New RFP Response"**
2. Click **"Use Demo RFP"** (loads sample data)
3. Click **"Create Project & Analyze"**
4. Wait ~30 seconds for Claude to work
5. Click tabs to see generated content
6. Click **"Export to Word"** to download

**Done! You've tested the full flow!** 🎉

---

## ❌ Troubleshooting

### Terminal says "command not found: node"
→ Install Node.js from https://nodejs.org/ (LTS version)
→ Restart Terminal after installing

### Terminal says "Cannot find module"
Copy this and run:
```bash
npm install
```

### Port 3000 is already in use
Copy this and run:
```bash
npm run dev -- -p 3001
```
Then visit http://localhost:3001

### API Key Error
Make sure .env.local has your real API key (not `sk-ant-xxxxx`)

Copy this to check:
```bash
cat .env.local
```

---

## 🛑 To Stop the Server

In the Terminal where `npm run dev` is running:

Press **Control + C** (hold Control, press C)

---

## 📝 Quick Reference

**All the copy-paste commands you need:**

```bash
cd ~/Downloads
unzip bidwise-hackathon-project.zip
cd bidwise-hackathon-project
node --version
npm install
cp .env.local.example .env.local
nano .env.local
npm run dev
```

Then visit: http://localhost:3000

---

## ✅ You're Done!

Once you see the home page at http://localhost:3000, you're ready to:
1. Test the demo RFP flow
2. Create your slides
3. Practice your pitch
4. Submit!

Good luck! 🚀
