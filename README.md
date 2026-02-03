# 🤖 WhatsApp Task Management Bot
> *Enterprise-grade task tracking, right where your team communicates.*

## 📋 Executive Summary
This system bridges the gap between formal project management and real-world execution. By leveraging the **WhatsApp Business API**, this bot allows managers to assign tasks programmatically while enabling field employees to update their status using simple, natural replies.

**The Problem:** Traditional Project Management tools are complex; WhatsApp groups are messy and unmeasurable.
**The Solution:** A structured, automated bot that turns chat messages into compliance-ready database records.

---

## 🔄 System Flow & Sample Usage

### 1. The Manager Assigns a Task
Instead of sending a manual text, the manager (or an automated system) triggers a task assignment. 

**Input (Manager System):**
- **Task:** "Inspect Site A - Generator Unit"
- **Due:** "Tomorrow, 5:00 PM"
- **Assignee:** +1 (555) 010-9999

### 2. The Notification (WhatsApp)
The employee immediately receives a structured message.

> **Bot:** 📌 *New Task Assigned*
>
> *Title:* Inspect Site A - Generator Unit
> *Due:* Fri Oct 20 2024
>
> Please update status:
> Reply *Start* to mark In Progress
> Reply *Done* to mark Completed

### 3. The Action (Interaction)
The employee doesn't need to log into a portal. They simply reply.

> **Employee:** Start
>
> **Bot:** ✅ Status updated to *In Progress*

*(The Manager's Dashboard instantly updates from "Pending" to "In Progress")*

---

## 🧪 Verified Test Scenarios
Use these test cases to validate the system behavior during User Acceptance Testing (UAT).

### Case 1: Standard Workflow (Happy Path)
| Step | Role | Action | Expected Outcome |
| :--- | :--- | :--- | :--- |
| 1 | Manager | Creates Task via API/Admin | Employee receives WhatsApp notification. |
| 2 | Employee | Replies **"Start"** | Database updates to `In Progress`. Bot confirms "✅ Status updated". |
| 3 | Employee | Replies **"Done"** | Database updates to `Completed`. Bot confirms completion. |

### Case 2: Ambiguous Input (Error Handling)
| Step | Role | Action | Expected Outcome |
| :--- | :--- | :--- | :--- |
| 1 | Employee | Replies **"Hello?"** or **"Ok"** | Bot responds with localized help text: *"❓ I didn't understand. Please reply 'Start' or 'Done'..."* |

### Case 3: No Pending Tasks
| Step | Role | Action | Expected Outcome |
| :--- | :--- | :--- | :--- |
| 1 | Employee | Replies **"Done"** (with no active task) | Bot checks DB, finds nothing, replies: *"🔍 You have no active tasks pending update."* |

---

## 💻 Manager Dashboard (Admin View)
The system includes a centralized **Compliance Dashboard** for stakeholders.
- **Real-time Status**: See who has read, started, or finished tasks.
- **Audit Trail**: Every update is time-stamped in the database.
- **Visual Filters**: Rapidly filter by *Pending*, *In Progress*, or *Completed*.

---

## ⚙️ Technical Setup (For Developers)

### 1. Prerequisites
- Node.js (v18+)
- Twilio Account (Sandbox API)
- SQLite (Pre-configured)

### 2. Quick Start
```bash
# Install dependencies
npm install

# Connect Database
npx prisma migrate dev --name init

# Start Server
npm run dev
```

### 3. Configuration
Ensure your `.env` file is populated with valid Twilio credentials:
```env
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

### 4. Triggering a Test Task (cURL)
To simulate a manager assigning a task:
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Client Demo Preparation",
    "assignee_phone": "+14155238886", 
    "due_date": "2024-12-31"
  }'
```
*(Replace `assignee_phone` with your sandbox-joined specific number)*
