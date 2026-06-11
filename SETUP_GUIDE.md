# GO-BRICS Team Workspace Deployment & Setup Guide (TASK_T08)

This guide outlines the step-by-step instructions for deploying, configuring, and governing the **GO-BRICS Team Communication Workspace** for **TASK_T08** using the **Shungite Shield** security protocols. 

It covers the physical setup of the communication space (Discord/Slack/Teams), configuring automated bot integrations, managing role permissions, and running the admin dashboard locally.

---

## 📁 1. Workspace Architecture & Channel Directory

The workspace is organized into **6 categories** containing **18 total channels**. All channels must follow lowercase, hyphen-separated naming conventions.

### Category: GENERAL CODESPACE
* **`#announcements`**
  * *Description*: Read-only channel for official program rules, weekly calendars, and critical sprint updates.
  * *Pinned Resources*: `Programme Rules`, `Weekly Calendar`, `Important Updates`
* **`#general-chat`**
  * *Description*: Networking and team-wide chat space.
  * *Pinned Resources*: `Community Guidelines`
* **`#helpdesk`**
  * *Description*: Tech support tickets, program Q&A, and platform troubleshooting.
  * *Pinned Resources*: `FAQ`, `Support Process`

### Category: TECH DEPARTMENT
* **`#tech-team`**
  * *Description*: Codebase coordination, repository access issues, and deployment syncs.
  * *Pinned Resources*: `GitHub Guide`, `Deployment SOP`
* **`#automation`**
  * *Description*: Webhooks, bot schedules, and automated process management.
  * *Pinned Resources*: `Automation Documentation`
* **`#project-builds`**
  * *Description*: CI/CD pipeline triggers, build output logs, and build reviews.
  * *Pinned Resources*: `Active Projects Tracker`

### Category: PRODUCT RESEARCH
* **`#market-research`**
  * *Description*: Competitor matrices, customer surveys, and research findings.
  * *Pinned Resources*: `Market Trends Report`, `Competitor Matrix`
* **`#product-specs`**
  * *Description*: Specifications drafting, roadmaps, and requirements mapping.
  * *Pinned Resources*: `PRD Template`, `Technical Architecture`
* **`#research-library`**
  * *Description*: Central repository for whitepapers, compliance standards, and journals.
  * *Pinned Resources*: `Academic Journals`, `Whitepapers`

### Category: PRODUCTION RESEARCH
* **`#manufacturing`**
  * *Description*: Prototyping schedules, factory vetting, and production runs.
  * *Pinned Resources*: `Factory Directory`, `Production Schedule`
* **`#supply-chain`**
  * *Description*: Sourcing suppliers, logistics tracking, and material sheets.
  * *Pinned Resources*: `Supplier Index`, `Logistics Cost Sheet`
* **`#quality-control`**
  * *Description*: Quality checklists, ISO standards compliance, and error logging.
  * *Pinned Resources*: `QC Checklists`, `ISO Standards`

### Category: CONTENT CREATION
* **`#content-planning`**
  * *Description*: Ideation, editorial calendar logs, and copywriting briefs.
  * *Pinned Resources*: `Editorial Calendar`, `Brand Strategy`
* **`#social-media`**
  * *Description*: Campaign copies, hashtag banks, and marketing scripts.
  * *Pinned Resources*: `Campaign Guidelines`, `Hashtag Library`
* **`#design-assets`**
  * *Description*: Logos, banner templates, assets library, and Figma links.
  * *Pinned Resources*: `Brand Asset Pack`, `Figma Board`

### Category: OPERATIONS & FINANCE
* **`#operations`**
  * *Description*: Deliverables tracking, organization charts, and operational manuals.
  * *Pinned Resources*: `Operations Manual`, `Org Chart`
* **`#task-tracking`**
  * *Description*: Sprint task boards, task assignments, and blocker lists.
  * *Pinned Resources*: `Active Task Dashboard`
* **`#gbp-reporting`**
  * *Description*: Ledgers, expense spreadsheets, and B2B reports for GBP audits.
  * *Pinned Resources*: `Financial Ledger`, `Budget Reports`

---

## 🔑 2. Permissions & Role-Based Access Control (RBAC)

To align with **Shungite Shield** security compliance, assign users to one of the following four roles:

1. **Administrator (Level 4 | System Root)**
   * *Permissions*: Full access, manage channels, delete/modify categories, audit logs, manage users, configure bot webhooks.
2. **Department Lead (Level 3 | Write & Moderate)**
   * *Permissions*: Modify pinned resources in department channels, create global announcements, moderate conversations.
3. **Team Member (Level 2 | Write)**
   * *Permissions*: Send messages in assigned department channels, access files, participate in threads, ask helpdesk questions.
4. **Guest (Level 1 | Read Only)**
   * *Permissions*: Read-only access to general and select library channels. No write access.

### Permissions Matrix Configuration:
| Action | Administrator | Dept Lead | Team Member | Guest |
| :--- | :---: | :---: | :---: | :---: |
| Create/Delete Channels | ✓ | ✗ | ✗ | ✗ |
| Pin Channel Resources | ✓ | ✓ | ✗ | ✗ |
| Create Announcements | ✓ | ✓ | ✗ | ✗ |
| Write Messages | ✓ | ✓ | ✓ | ✗ |
| Edit Webhooks/Integrations | ✓ | ✗ | ✗ | ✗ |

---

## 🤖 3. Automation Setup (Webhooks & Cron Bots)

Deploy three active bot agents using Slack Webhooks, Discord Bots, or Zapier integrations:

### 1. Daily Standup Bot
* **Trigger**: `09:00 IST Daily` (Monday through Friday)
* **Actions**:
  1. Post standup template in `#general-chat`:
     ```text
     🚨 Daily Standup Bot Triggered 🚨
     Please reply with:
     1. What you did yesterday
     2. What you are doing today
     3. Any blockers?
     ```
  2. Parse replies and output a compiled summary inside the Operations ledger files.

### 2. GBP Reminder Bot
* **Trigger**: `Every Friday 16:00 IST`
* **Actions**:
  1. Scan `#gbp-reporting` spreadsheet ledger for blank/incomplete fields.
  2. Send reminder pings to members with pending budget reports.
  3. Compile week-end balance summaries for the Department Leads.

### 3. Deadline Alert Bot
* **Trigger**: `24 Hours before TASK_T08 deadlines`
* **Actions**:
  1. Audit active milestones on task trackers.
  2. Issue a high-priority alert ping to the Tech Lead and Department Leads if submissions remain incomplete.

---

## 🚀 4. Running the Admin Dashboard locally

We have created a custom React administration portal that displays live metrics, allows interactive channel reviews, simulates automation bot runs, and exports A4 reports.

### Local Installation:
1. Clone the repository:
   ```bash
   git clone https://github.com/Krisshna-16/T08-go-bricks.git
   cd T08-go-bricks
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Run in development mode:
   ```bash
   npm run dev
   ```
4. Build static distribution:
   ```bash
   npm run build
   ```
   *Files will compile into the `./dist` folder.*

---

## 📋 5. Operational Maintenance Checklist

To maintain Shungite Shield certification, the workspace administrator must execute:
* **Weekly**: Archive inactive sprint threads on Saturdays at 20:00.
* **Monthly**: Audit membership roles and revoke unused webhook/API key permissions.
* **Onboarding**: Check new hires against the security database before adding them to `#helpdesk`.
