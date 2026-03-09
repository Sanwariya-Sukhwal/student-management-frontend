# 🎓 Student Management System (React Frontend)

A **Student Management System** built with **React.js + Vite** that allows users to manage student data with full CRUD functionality.

This application works **entirely on the frontend** using **local JSON data and React state**, fulfilling the assignment requirement.

The system allows users to:

* View students
* Add new students
* Edit student details
* Delete students with confirmation
* Download the student list as an Excel file
* Experience a simulated loading state


# 🚀 Live Demo

After deployment on Vercel, the live project will be available at:

https://your-project-name.vercel.app



# 🛠️ Tech Stack

Frontend technologies used in this project:

* React.js
* Vite
* JavaScript
* CSS
* XLSX (Excel export)
* FileSaver


# ✨ Features

### Student Table

Displays a list of students with the following columns:

* Name
* Email
* Age
* Actions (Edit / Delete)


### Add Student

Users can add new students using a form.

Validation rules:

* All fields are required
* Email must be valid


### Edit Student

* Click **Edit** to modify student details
* The form is automatically **pre-filled**
* Same validation rules apply


### Delete Student

* Users can delete a student
* A **confirmation dialog** appears before deletion



### Simulated Loading State

The application simulates a loading screen when data is first loaded.

Example:
```
Loading Students...
```


### Excel Download

Users can download the student list as an **Excel file (.xlsx)**.

The file contains:

* Name
* Email
* Age



# 📁 Project Structure

student-management-system
│
├── public
│
├── src
│   │
│   ├── components
│   │   ├── StudentForm.jsx
│   │   ├── StudentTable.jsx
│   │   └── Loading.jsx
│   │
│   ├── data
│   │   └── students.json
│   │
│   ├── styles
│   │   └── style.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md


# ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1️⃣ Clone the Repository
git clone https://github.com/yourusername/student-management-system.git



### 2️⃣ Navigate to the Project Folder

cd student-management-system



### 3️⃣ Install Dependencies

npm install


### 4️⃣ Run the Development Server
npm run dev

### 5️⃣ Open in Browser
http://localhost:5173


# 📦 Required Packages

Install Excel export libraries:

npm install xlsx file-saver
These libraries allow exporting student data to Excel.



# 📊 Excel Export

The Excel export feature uses:

* **XLSX**
* **FileSaver**

Example code used in the project:
javascript
const worksheet = XLSX.utils.json_to_sheet(students);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, "Students");


# 🌐 Deployment Guide (Vercel)
This project is deployed using **Vercel**.


## Step 1 — Push Project to GitHub
Initialize Git:

git init
git add .
git commit -m "Initial commit"
Create a GitHub repository and connect it:
git branch -M main
git remote add origin https://github.com/yourusername/student-management-system.git
git push -u origin main


## Step 2 — Deploy to Vercel

1. Go to **https://vercel.com**
2. Login using your **GitHub account**
3. Click **Add New Project**
4. Import your repository
5. Click **Deploy**

Vercel will automatically detect the **Vite + React project**.

---

## Step 3 — Access Live Project

After deployment you will receive a live URL like:

https://student-management-system.vercel.app


# 📌 Assignment Requirements Covered

This project satisfies the assignment requirements:

1. React.js frontend application
2. Students table with Name, Email, Age, Actions
3. Add student form with validation
4. Edit student with pre-filled form
5. Delete student with confirmation dialog
6. Simulated loading state
7. Excel file download
8. Deployment on hosting platform

---

# ⭐ Future Improvements

Possible improvements for future versions:

* Search students
* Filter students
* Pagination
* Backend API with Node.js or NestJS
* PostgreSQL database integration

---

# 👨‍💻 Author

Developed by:

**Sanwariya Lal Sukhwal**



