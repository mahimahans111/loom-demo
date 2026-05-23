# 🎬 Loom × Rovo Dev Demo — Full Step-by-Step Guide

---

## STATUS

| Clip | What | Status |
|------|------|--------|
| 🎬 Clip 1 | Trigger the bug in the app | ✅ DONE — loom.com/share/ce93d2af8b9646da9d9aba4b0d478371 |
| 🎬 Clip 2 | Show Loom bug report (console logs, network traces) | ⏳ Next |
| 🎬 Clip 3 | Rovo Dev analyzes Loom → creates PR | ⏳ Next |
| 🎬 Clip 4 | Standup recorded in Loom → Jira auto-syncs | ⏳ Later |

---

## 🎬 CLIP 2 — Showing the Loom Bug Report

**What this clip demonstrates:** *"Loom automatically grabs console logs, network tabs, and device info — just send the video and you get all the exact technical details handed to you."*

### Before you record:
- Open your Loom: https://www.loom.com/share/ce93d2af8b9646da9d9aba4b0d478371
- Scroll down below the video and confirm you can see the captured dev panels (Console, Network, Device Info)
- Start a new Loom recording (screen only is fine)

### Steps:
1. Hit record
2. Open the bug report Loom link — let it play for 3–4 seconds
3. Scroll down to the **Console logs** panel — pause so viewers can read the errors:
   - `[TaskFlow] ❌ Failed to complete task TF-101`
   - `[TaskFlow] Error: Failed to fetch`
   - `[TaskFlow] Request URL: https://api.taskflow-app.io/v1/tasks/TF-101/complete`
4. Click into the **Network** tab — show the failed request (red)
5. Briefly show **Device info** (browser, OS)
6. Stop recording

---

## 🎬 CLIP 3 — Rovo Dev Fixes the Bug

**What this clip demonstrates:** *"Rovo Dev can analyze the Loom, read the logs, find the issue, and create a pull request with the fix."*

### Before you record:
- Open VS Code in the `loom-demo` folder
- Open `src/App.jsx` so the code is visible — the bug is on **line 44** (`payments.kove-shop.io` should be `payments.kove.io`)
- Click the Atlassian extension in the VS Code sidebar to open Rovo Dev
- Have your Loom bug link ready

### Steps:
1. Hit record
2. Briefly show `src/App.jsx` open in VS Code — don't explain yet, just let it be visible
3. Click into the Rovo Dev chat panel
4. Paste this prompt (already has your Loom link filled in):

---

**ROVO DEV PROMPT — copy this exactly:**
```
I have a bug report 

A user clicked a button to trigger an action and got a network failure — the app couldn't reach the API.

Looking at the code in src/App.jsx, the fetch request is going to the wrong domain:
https://payments.kove-shop.io/api/v2/checkout

The correct domain should be:
https://payments.kove.io/api/v2/checkout

The `-shop` subdomain was accidentally included. Please:
1. Fix the URL in src/App.jsx
2. Create a pull request with the fix
```

---

5. Let Rovo Dev run — don't cut the recording. Let it:
   - Read the Loom link
   - Find the line in `src/App.jsx`
   - Edit the file
   - Create the PR on GitHub
6. When the PR appears — hover over it / zoom in so it's readable on camera
7. Stop recording

---

## 🎬 CLIP 4 — Jira Standup Sync

**What this clip demonstrates:** *"If you record your standups with Loom, it automatically suggests and syncs updates to your Jira tickets."*

### Setup (do this first):
Go to Jira → Create Project
- **Name:** `Kove Store`
- **Key:** `KST`

Create these tickets:
- **KST-12** (Bug): `Place Order button fails — wrong API domain in checkout`
- **KST-15** (Story): `Add size selector to product cards`

### Steps:
1. Hit record in Loom (camera + screen)
2. Do a 30-second standup:
   > *"Quick standup — yesterday I worked on KST-12, the checkout bug. Rovo Dev spotted the wrong API domain and got a PR up. Today I'm picking up KST-15, adding the size selector. No blockers."*
3. Stop the Loom recording
4. Accept the Jira sync suggestion that appears
5. Show the Jira tickets updating
6. Stop your screen recording

---

## THE BUG AT A GLANCE

| | Detail |
|--|--|
| **File** | `src/App.jsx` |
| **Line** | ~44 |
| **Bug** | `https://payments.kove-shop.io/api/v2/checkout` |
| **Fix** | `https://payments.kove.io/api/v2/checkout` |
| **Error in console** | `[Kove] ❌ Checkout request failed` + `TypeError: Failed to fetch` |
| **Loom recording** | https://www.loom.com/share/ce93d2af8b9646da9d9aba4b0d478371 |
