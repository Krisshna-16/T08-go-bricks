# GO-BRICS Team Communication Workspace (TASK_T08)

A premium, interactive administration dashboard demonstrating a fully configured communication workspace for **TASK_T08 (Grade B | 90 GBP)** under the **Shungite Shield** brand. 

This React web application mimics a professional Slack/Discord administration suite, providing interactive proof of channel setup, resource pinning, permissions enforcement, and cron-based automation workflows.

---

## 🛡️ Shungite Shield Brand Aesthetic

* **Background**: Sleek Pitch Black (`#0A0A0A`)
* **Cards**: Elegant Charcoal Card overlays (`#1A1A1A`)
* **Accents**: Neon Green (`#00FF41`) glow highlights
* **Typography**: Outfit & Inter Google Fonts integration
* **Aesthetics**: Subtle glowing status pulses, glassmorphism borders, and interactive visual feedback.

---

## 📁 Key Features & Configurations

### 📊 1. Executive Dashboard (Tab 1)
* **Workspace Metrics**: Dynamic count of 18 Channels, 5 Departments, 4 Active Roles, 26 Pinned Resources, and 3 Active Automations.
* **Workspace Health Indicator**: A glowing radial progress ring displaying a **96% compliance score** based on directory setup, permission checks, and bot test logs.
* **Analytics Charts**: Four responsive Recharts diagrams demonstrating:
  1. *Channels by Department* (bar chart)
  2. *Resource Distribution* (horizontal bar chart)
  3. *Permission Breakdown by Member Count* (donut chart)
  4. *Weekly Automation Trigger Logs* (area chart)

### 💬 2. Workspace Channel Structure (Tab 2)
An interactive Discord-style channel directory grouped by organizational divisions. Users can click channels to view details, active pinned documents, and **chat history**. You can type and send messages to trigger simulated auto-responses.
* **General**: `#announcements`, `#general-chat`, `#helpdesk`
* **Tech Department**: `#tech-team`, `#automation`, `#project-builds`
* **Product Research**: `#market-research`, `#product-specs`, `#research-library`
* **Production Research**: `#manufacturing`, `#supply-chain`, `#quality-control`
* **Content**: `#content-planning`, `#social-media`, `#design-assets`
* **Operations**: `#operations`, `#task-tracking`, `#gbp-reporting`

### 🔑 3. Role Permissions Matrix (Tab 3)
* **RBAC Setup**: Detailed view of the 4 active roles: **Administrator** (Full access), **Department Lead** (Write/Moderate), **Team Member** (Write), and **Guest** (Read-only).
* **Matrix Grid**: A clean, tabulated reference highlighting permission access across specific action scopes (channel creation, webhook configuration, direct messaging).

### 🤖 4. Automation Center (Tab 4)
Defines parameters for 3 system bots:
* **Daily Standup Bot** (Trigger: `09:00 IST Daily`) - Post reminders, compile team updates, and log summaries.
* **GBP Reminder Bot** (Trigger: `Every Friday 16:00`) - Scan operational ledgers and notify members with pending reports.
* **Deadline Alert Bot** (Trigger: `24h before deadline`) - Track milestone schedules and issue warnings to leads.
* **Interactive Simulator**: Run simulated bots to output execution logs with progress bars and weekly statistics.

### 📜 5. Print-Ready Implementation Guide (Tab 5)
A comprehensive wiki outlining:
* Workspace Architecture & Purpose
* Naming conventions and Department structures
* Role-based access governance policies
* Onboarding & maintenance procedures

---

## 🖨️ PDF Report Exporting

The application features dedicated `@media print` CSS overrides optimized for **A4 portrait printing**. 
Clicking the **Print Workspace Report** button hides screen-only elements (tabs, inputs, buttons) and reformats all sections sequentially, generating a professional, clean multi-page PDF document.

---

## 🚀 Running the Application

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+ recommended)
* npm

### Installation
1. Navigate to the project root directory:
   ```bash
   cd go-brics-team-workspace
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

### Development Server
Start the local server:
```bash
npm run dev
```

### Production Build
Build the optimized application:
```bash
npm run build
```
The compiled output will be generated in the `dist` folder, ready for static hosting.
