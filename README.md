<div align="center">

# ◈  MISBAH SMS

### STUDENT RECORD MANAGEMENT SYSTEM

**A smarter way to manage student information.**

<p>
  <img src="https://img.shields.io/badge/PROJECT-STUDENT%20MANAGEMENT-087E8B?style=for-the-badge">
  <img src="https://img.shields.io/badge/STACK-MERN-172F4D?style=for-the-badge">
  <img src="https://img.shields.io/badge/STATUS-COMPLETED-15966B?style=for-the-badge">
</p>

<p>
  <b>React.js</b> • <b>Node.js</b> • <b>Express.js</b> • <b>MongoDB</b>
</p>

---

### ✨ ORGANIZE. MANAGE. SIMPLIFY.

A modern full-stack web application designed to make student record management simple, efficient, and intuitive.

</div>

---

# 📌 TABLE OF CONTENTS

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Application Modules](#-application-modules)
- [Project Architecture](#-project-architecture)
- [Project Structure](#-project-structure)
- [Database Design](#-database-design)
- [API Documentation](#-api-documentation)
- [Installation Guide](#-installation-guide)
- [Application Screenshots](#-application-screenshots)
- [Future Enhancements](#-future-enhancements)
- [Developer](#-developer)

---

# 🌟 ABOUT THE PROJECT

**Misbah Student Record Management System** is a full-stack web application developed to manage university student records through an interactive administrative dashboard.

The application provides a centralized platform where administrators can add, view, search, update, and delete student information.

It uses a React-based frontend, an Express and Node.js backend, and MongoDB Atlas for persistent database storage.

### 🎯 Project Objectives

- Simplify student information management.
- Reduce manual record-management tasks.
- Provide efficient CRUD operations.
- Implement RESTful API communication.
- Maintain structured student records in MongoDB.
- Create a responsive and user-friendly administrative interface.

---

# 🚀 KEY FEATURES

<table>
<tr>
<td width="50%">

### 📊 Interactive Dashboard
View student statistics and student records from a centralized dashboard.

</td>
<td width="50%">

### ➕ Add Students
Register new students with validated information.

</td>
</tr>
<tr>
<td>

### 👥 View Students
Display student records in an organized data table.

</td>
<td>

### 🔍 Smart Search
Find students using their name or roll number.

</td>
</tr>
<tr>
<td>

### ✏️ Update Records
Edit existing student information.

</td>
<td>

### 🗑️ Delete Records
Remove unwanted student records.

</td>
</tr>
<tr>
<td>

### 📦 Bulk Insertion
Insert multiple student records through one API request.

</td>
<td>

### 🗄️ MongoDB Integration
Store and retrieve records using MongoDB Atlas.

</td>
</tr>
<tr>
<td>

### 🔔 Interactive Header
Access notifications, global search, and profile options.

</td>
<td>

### 🛡️ Admin Profile
Access the administrator profile interface through the sidebar.

</td>
</tr>
</table>

---

# 💻 TECHNOLOGY STACK

<div align="center">

| Layer | Technologies |
|:---:|:---|
| **Frontend** | React.js, Vite, JavaScript, CSS3 |
| **HTTP Communication** | Axios |
| **Icons** | Lucide React |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **ODM** | Mongoose |
| **API Testing** | Postman |
| **Development Tools** | Visual Studio Code, Git |

</div>

---

# 🧩 APPLICATION MODULES

### 01 — Dashboard Module
Provides an overview of student records, statistical information, and a centralized navigation interface.

### 02 — Add Student Module
Allows administrators to enter student details and save new records to the database.

### 03 — View Students Module
Displays available student records and provides editing and deletion functionality.

### 04 — Search Student Module
Searches student records using student names or roll numbers.

### 05 — Admin Panel
Provides an administrator profile interface and interactive navigation.

### 06 — REST API Module
Handles communication between the frontend and backend through HTTP requests.

---

# 🏗️ PROJECT ARCHITECTURE

```text
             ADMINISTRATOR
                   |
                   ▼
        REACT.JS FRONTEND
          (Vite Development)
                   |
                   ▼
            AXIOS REQUESTS
                   |
                   ▼
         EXPRESS.JS REST API
                   |
                   ▼
          NODE.JS BACKEND
                   |
                   ▼
             MONGOOSE
                   |
                   ▼
            MONGODB ATLAS
                   |
                   ▼
          STUDENT COLLECTION
```

**Architecture Explanation:**

1. The administrator interacts with the React frontend.
2. Axios sends HTTP requests to the backend.
3. Express.js receives and processes API requests.
4. Mongoose communicates with MongoDB.
5. The database returns the requested information.
6. The backend sends JSON responses to the frontend.

---

# 📁 PROJECT STRUCTURE

```text
Misbah_Student_Management_System/
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── studentController.js
│   │
│   ├── middleware/
│   │
│   ├── models/
│   │   └── Student.js
│   │
│   ├── routes/
│   │   └── studentRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── index.html
│   └── package.json
│
└── README.md
```

---

# 🗄️ DATABASE DESIGN

**Database Name:** `MisbahStudentDB`

**Collection Name:** `students`

### Student Schema

| Field | Data Type | Description |
|:---|:---:|:---|
| studentName | String | Student's full name |
| rollNumber | String | Unique student roll number |
| email | String | Student email address |
| department | String | Academic department |
| semester | Number | Current semester |
| section | String | Student section |
| contactNumber | String | Contact information |
| address | String | Residential address |
| createdAt | Date | Record creation time |
| updatedAt | Date | Last update time |

---

# 🔌 API DOCUMENTATION

**Base URL**

```text
http://localhost:5000/api/students
```

| HTTP Method | Endpoint | Function |
|:---:|:---|:---|
| POST | `/` | Add a student |
| POST | `/bulk` | Insert multiple students |
| GET | `/` | Retrieve all students |
| GET | `/:id` | Retrieve student by ID |
| GET | `/search?name=Misbah` | Search by name |
| GET | `/search?rollNumber=BSCS-2024-001` | Search by roll number |
| PUT | `/:id` | Update student information |
| DELETE | `/:id` | Delete student record |

### Example API Response

```json
{
  "success": true,
  "message": "Student added successfully!",
  "data": {
    "studentName": "Misbah Saeed",
    "rollNumber": "BSCS-2024-001",
    "department": "Computer Science",
    "semester": 5,
    "section": "B"
  }
}
```

---

# ⚙️ INSTALLATION GUIDE

### Prerequisites

Install the following tools before running the project:

- Node.js and npm
- Visual Studio Code
- MongoDB Atlas account
- Git (optional)

### STEP 01 — Get the Project

Open the project folder in Visual Studio Code.

### STEP 02 — Configure Backend

```bash
cd backend
npm install
```

Create or configure the `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### STEP 03 — Configure Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### STEP 04 — Open the Application

Open the frontend URL in your browser and start managing student records.

---

# 📸 APPLICATION SCREENSHOTS

The project includes screenshots demonstrating:

| Screenshot | Description |
|:---|:---|
| Dashboard | Main administrative dashboard |
| Add Student | Student registration interface |
| View Students | Complete student records table |
| Edit Student | Student information editing |
| Admin Profile | Administrator profile interface |
| Notifications | Interactive notification dropdown |
| Admin Menu | Profile dropdown functionality |
| Postman Testing | REST API request and response testing |
| MongoDB Atlas | Stored student records |

*Project screenshots are maintained separately for documentation and submission.*

---

# 🔮 FUTURE ENHANCEMENTS

The following features can be considered for future versions:

- Administrator authentication and authorization.
- Role-based access control.
- Export student records to PDF and Excel.
- Pagination for large student datasets.
- Advanced filtering and sorting.
- Student profile photographs.
- Academic performance tracking.
- Automated report generation.

---

# 👩‍💻 DEVELOPER

<div align="center">

## MISBAH SAEED

**BS Computer Science Undergraduate**

Student Record Management System

*Web Technology Lab Project*

---

### BUILT WITH 💙 AND CODE

**React • Node.js • Express • MongoDB**

</div>

---

<div align="center">

**© 2026 Misbah Student Record Management System**

*Designed to make student management smarter and simpler.*

</div>