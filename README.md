# Branch Hub 🧭

**Orders control room for multi-branch bakeries and cafés**

![React](https://img.shields.io/badge/React-3b6cff?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7c5cff?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-22d3ee?style=for-the-badge&logo=tailwindcss&logoColor=white)
[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-050b1a?style=for-the-badge&logo=netlify&logoColor=22d3ee)](https://dashboard-weld-nine-32.vercel.app/)

📍 Built by Mehreen Khalid · Punjab, Pakistan

---

## 🎯 About the Project

Branch Hub is a business dashboard for owners who run more than one branch. Orders usually arrive on WhatsApp, deadlines get lost in chats, and nobody knows which branch is busy or which ingredient is about to run out.

This dashboard answers three questions the moment you open it:

- **What is late right now?**
- **What needs to be delivered today?**
- **Which branch is busy, and what is running low?**

It is designed mobile-first, because most shop owners check their business from a phone.

---

## ✨ Features

**Overview**
- "Needs attention" panel that only appears when something is late, urgent or low on stock
- KPI cards with 7-day trends, time-of-day chart, order source and branch share donuts
- Busiest weekdays, top selling items and upcoming deliveries

**Orders**
- Kanban board: New → Confirmed → Preparing → Ready → Delivered
- Drag and drop on desktop, one-tap action buttons on mobile
- Order details drawer with items, notes, deadline and Call / WhatsApp buttons
- Search and filters for urgent and overdue orders

**New order in seconds**
- Paste a WhatsApp message and auto-fill customer, phone, items, branch and delivery time
- Understands Roman Urdu phrases like "kal shaam 5 baje" and "jaldi"
- Validation, quick time chips and a live total

**Stock**
- Low and out-of-stock alerts with minimum level markers
- One-tap restock and an "Add item" form

**Customers**
- Customer list built automatically from orders, with repeat and VIP tags
- Total spend, average order, favourite item and full order history

**Branches**
- Branch comparison by value and orders
- Busy hours heatmap built from real orders

**Settings**
- Rename branches once and update them everywhere
- Dark and light theme
- Export orders, stock and customers to CSV
- Reset demo data or start fresh with your own

**Extras**
- Notification bell with real alerts (overdue, urgent, new orders, low stock)
- Fully responsive with bottom navigation on mobile
- Data saved in the browser, no account needed

---

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Framework | React 19, Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router |
| State | Zustand (with localStorage persistence) |
| Drag and drop | dnd-kit |
| Icons | Lucide React |
| Charts | Custom SVG components (no chart library) |

---

## 📂 Project Structure

```
src/
├─ components/
│  ├─ layout/      Sidebar, Topbar, BottomNav, notifications
│  ├─ board/       Kanban columns, order cards, order drawer
│  ├─ orders/      New order drawer
│  ├─ stock/       Stock rows, add item sheet
│  ├─ customers/   Customer list and drawer
│  ├─ branches/    Branch cards and heatmap
│  ├─ overview/    Overview widgets
│  ├─ charts/      Line, bar, donut and sparkline charts
│  └─ ui/          Card, logo, toast, theme toggle
├─ pages/          Overview, Orders, Stock, Customers, Branches, Settings
├─ store/          Orders, stock, notifications and UI state
├─ hooks/          Theme, notifications, time helpers
├─ utils/          Formatting, parsing, CSV and chart helpers
└─ data/           Demo data and settings
```

---

## 🚀 Run Locally

```bash
git clone https://github.com/mehreencodes/Dashboard.git
cd Dashboard
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To build for production:

```bash
npm run build
```

---

## 🗒️ Notes

- The app starts with **demo data** so every page has something to show. Go to **Settings → Start fresh** to begin with your own orders.
- All data is stored in your browser (localStorage). Use **Settings → Export** to keep a CSV backup.

---

## 🔭 Roadmap

- [ ] Backend and login (Firebase or Node.js)
- [ ] Automatic stock deduction from orders
- [ ] Print-friendly order slips
- [ ] Multi-user roles for branch managers

---

## 👩‍💻 Author

**Mehreen Khalid** · React.js Developer
