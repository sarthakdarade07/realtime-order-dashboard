# Real-time Order Management System

A robust full-stack web application designed to demonstrate real-time data synchronization between a backend database and connected clients. The system strictly adheres to a **Push Model**, pushing database updates to the client instantly without relying on frequent, resource-heavy polling.

![Dashboard Screenshot](./screenshot.png)

*The dashboard features real-time dynamic rendering. The status badge indicates an active SSE connection, and toast notifications provide instant alerts when a database modification occurs.*

---

## 🛠️ Technology Stack

*   **Database**: MySQL
*   **Backend**: Node.js, Express.js (REST API), Node Native `EventEmitter`
*   **Frontend**: React.js, Tailwind CSS (for premium, responsive styling)
*   **Real-time Protocol**: Server-Sent Events (SSE) via standard HTTP and native browser `EventSource`.

---

## 🧠 Architecture & Design Approach (Evaluation Criteria)

### 1. Design Thinking: Scalability & Efficiency
The core requirement of this project was to efficiently propagate database updates to connected clients in real-time without frequent polling.
*   **The Approach (Application-Level Event Bus)**: Instead of setting up complex external dependencies (like Debezium for CDC) which overcomplicate local development, we utilized an Application-Level Event Bus. Every time an `INSERT`, `UPDATE`, or `DELETE` API call succeeds in modifying the MySQL database, the backend triggers a native Node `order_changed` event.
*   **Why Server-Sent Events (SSE) over WebSockets?** WebSockets provide two-way, full-duplex communication, which is overkill for this specific assignment since we only need the server to *push* updates. SSE is the optimal, efficient choice because:
    *   It uses a single, persistent one-way HTTP stream.
    *   It is natively supported by browsers via the `EventSource` API (no heavy client libraries required).
    *   It easily bypasses firewall and load-balancer issues common with WebSockets.
    *   It has built-in automatic reconnection logic.

### 2. Correctness: Real-Time Updates
The system accurately handles all database state changes. Whether an order is created, its status changed (Pending/Shipped/Delivered), or deleted, the backend `EventEmitter` instantly broadcasts the specific change to all connected clients over the SSE stream, which updates the React UI seamlessly.

### 3. Code Quality: Modularity & Readability
To achieve high Code Quality and maintainability, this project strictly avoids monolithic file structures, adhering to the Single Responsibility Principle:
*   **Backend Modularity (MVC Pattern)**: Cleanly separated into `config/db.js` (database connection), `utils/eventBus.js` (Event Bus singleton), `routes/orderRoutes.js`, and `controllers/orderController.js`.
*   **Frontend Modularity**: The React application uses isolated, reusable components (`Toast.js`, `OrderForm.js`, `OrderTable.js`) and extracts all network logic into a dedicated `services/api.js` file.

---

## 🚀 Documentation: Getting Started

Follow these steps to run the application on your local machine.

### Prerequisites
*   Node.js (v14+)
*   A local MySQL Server (e.g., XAMPP, MySQL Workbench, CLI)

### Step 1: Database Setup
1. Open your local MySQL server.
2. Open the `setup.sql` file located in the root folder of this project.
3. Copy all the SQL code inside `setup.sql` and run it in your SQL client. 
   *(This script automatically creates a database named `apt`, creates the `orders` table, and inserts seed data).*

### Step 2: Configure SQL Credentials
If your local MySQL server uses a specific password, you must update the backend configuration:
1. Open the file: `backend/config/db.js`
2. Change the `user` (line 5) and `password` (line 6) to match your local MySQL credentials. 

### Step 3: Run the Backend
Open a terminal, navigate to the `backend` folder, and start the server:
```bash
cd backend
npm install
npm start
```
*You should see the message: "Backend server running on http://localhost:5000".*

### Step 4: Run the Frontend
Open a **new** terminal, navigate to the `frontend` folder, and start the React app:
```bash
cd frontend
npm install
npm start
```
*Your browser will automatically open to `http://localhost:3000` showing the application.*

---

## ✅ Testing the Real-Time Functionality

To prove that the system is pushing real-time updates and **not polling**, follow this test scenario:

1.  Open the React frontend (`http://localhost:3000`) in **two separate browser windows** side-by-side.
2.  In Window 1, use the dropdown in the table to change the status of an order from "Pending" to "Shipped", or use the top form to add a new order entirely.
3.  Watch Window 2 — you will see a blue toast notification pop up in the corner detailing exactly what changed, and the table will update instantly, without you ever hitting refresh or waiting for a polling cycle!
