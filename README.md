# 💰 Finance Data Processing & Access Control Backend

A professional, full-stack financial management system built to demonstrate **API Design**, **Data Modeling**, and **Role-Based Access Control (RBAC)**. 

This project follows a clean **N-Tier architecture** (Routes → Controllers → Services → Repositories) and uses **SQLite** for reliable, local data persistence.

---

## 🌟 Key Features

- **User & Role Management**: 
  - Manage users with designated roles: `ADMIN`, `ANALYST`, and `VIEWER`.
  - Toggle user status between `ACTIVE` and `INACTIVE`.
- **Financial Records Management**:
  - Full CRUD operations for transactions (Amount, Type, Category, Date, Notes).
  - Advanced filtering by date range, category, type, and search.
- **Dashboard Analytics**:
  - Aggregated endpoints for Total Income, Total Expenses, and Net Balance.
  - Category-wise totals and time-based trends (Monthly/Weekly).
- **Access Control (RBAC)**:
  - Strict backend enforcement via middleware.
  - `ADMIN`: Full access (Users + Records + Trash).
  - `ANALYST`: View-only access to records and insights.
  - `VIEWER`: View-only access to summary charts.
- **Data Persistence**: Local **SQLite** database with automatic initialization and sample data seeding.

---

## 🛠️ Technical Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: SQLite (via `sqlite` & `sqlite3` driver)
- **Validation**: Zod (Schema-based input validation)
- **Architecture**: Separated Concerns (Controllers, Services, Repositories, Middlewares)

---

## 🚀 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Run the Application
```bash
npm start
```
The server will start on [http://localhost:3000](http://localhost:3000).

### 3. Database Initialization
On the first run, the system will:
1. Create `finance.db` in the root directory.
2. Initialize `users` and `financial_records` tables.
3. **Seed sample data** including 3 users (one per role) and 12+ financial records across March and April 2026.

---

## 🔑 User Testing (Roles)

You can switch between users via the "View As" dropdown in the UI. This sends the `X-User-Id` header to the backend.

| ID | Username | Role | Initial Permissions |
| :--- | :--- | :--- | :--- |
| **1** | `admin_user` | **ADMIN** | Create/Edit/Delete records, Restore from Trash, Manage Users. |
| **2** | `analyst_user` | **ANALYST** | View all records and summary charts. |
| **3** | `viewer_user` | **VIEWER** | View summary charts only. |

---

## 📜 Documentation & Assumptions

- **Simplified Auth**: For demonstration, we use the `X-User-Id` header to identify users instead of a full JWT login flow.
- **Soft Deletes**: Deleting a record moves it to the "Trash" (`is_deleted = 1`). Admins can restore these records.
- **Case Sensitivity**: Roles and Status are stored in **ALL CAPS** (e.g., `ADMIN`, `ACTIVE`) to ensure consistency with backend middleware checks.
- **Timezone**: The server records `created_at` and `updated_at` in UTC.

---

## ✅ Compliance Checklist (Assignment Requirements)

- [x] **User Management**: Roles, status toggling, and RBAC enforcement.
- [x] **Financial Records**: Full CRUD support with advanced filtering.
- [x] **Analytics**: Total income, expenses, balance, and trends.
- [x] **Validation**: Zod schema validation for all incoming data.
- [x] **Persistence**: Reliable Relational storage with SQLite.
