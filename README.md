# 📘 Student Management App  
### Server Side Rendering (SSR) + MVC + MongoDB

---

## 📌 Project Overview

This is a simple **Student Management Application** built using:

- Node.js
- Express.js
- EJS (Server Side Rendering)
- MongoDB
- Mongoose
- MVC Architecture

This project demonstrates how the server renders HTML pages dynamically using data from MongoDB.

No React.  
No REST API.  
No JSON responses.

Everything is rendered on the server using EJS.

---

# 🎯 Learning Objectives

After completing this project, you will understand:

- What is Server Side Rendering (SSR)
- How MVC architecture works
- How Express handles routes
- How EJS renders dynamic HTML
- How MongoDB stores data
- How Mongoose connects Node.js with MongoDB
- Complete request → response flow

---

# 🧠 What is Server Side Rendering (SSR)?

In SSR:

1. Browser sends request to server  
2. Server fetches data from database  
3. Server generates complete HTML using EJS  
4. Browser receives ready-to-display HTML  

Rendering happens on the **server**, not in the browser.

---

# 🏗️ MVC Architecture Explanation

MVC stands for:

## 1️⃣ Model
Handles:
- Database
- Data structure
- Schema
- Queries

Example:
- Student schema
- Student collection in MongoDB

---

## 2️⃣ View
Handles:
- UI
- HTML
- EJS templates

Example:
- students.ejs

---

## 3️⃣ Controller
Handles:
- Business logic
- Connecting model and view
- Processing form data

Example:
- Getting students from database
- Adding new student

---

# 🔁 Complete Request Flow

Browser  
→ Route  
→ Controller  
→ Model (MongoDB)  
→ Controller  
→ View (EJS)  
→ HTML Response  
→ Browser  

---

# 📁 Project Structure

```
student-ssr-mongo/
│
├── config/
│   └── db.js
│
├── models/
│   └── studentModel.js
│
├── controllers/
│   └── studentController.js
│
├── routes/
│   └── studentRoutes.js
│
├── views/
│   └── students.ejs
│
├── public/
│   └── styles.css
│
├── app.js
└── package.json
```

Each folder has one responsibility.

---

# 🗄️ Database Details

Database: MongoDB  
Database Name: `studentDB`  
Collection: `students`

Schema:

- name (String, required)

Example document:

```
{
  "_id": "654abc123",
  "name": "Sai"
}
```

---

# ⚙️ Installation & Setup

## Step 1: Clone the project

```bash
git clone <your-repository-url>
cd student-ssr-mongo
```

---

## Step 2: Install dependencies

```bash
npm install
```

---

## Step 3: Make sure MongoDB is running

Default local connection:

```
mongodb://127.0.0.1:27017/studentDB
```

---

## Step 4: Start the server

```bash
node app.js
```

Server runs at:

```
http://localhost:3000
```

---

# 🧾 Features

- Add new student
- Display all students
- Data stored in MongoDB
- Server-side rendered HTML
- Clean mustard-themed UI
- MVC structured project

---

# 🎨 Styling Information

- Primary Color: Mustard Yellow
- Clean centered layout
- Flexbox used for form alignment
- Card-style student list

CSS file location:

```
public/styles.css
```

---

# 🔍 Important Express & Mongoose Concepts Used

## express.urlencoded()
Reads form data from POST request.

## res.render()
Renders EJS template with dynamic data.

## res.redirect()
Redirects user after form submission.

## mongoose.Schema()
Defines structure of documents in MongoDB.

## mongoose.model()
Creates model to interact with collection.

---

# 🆚 SSR vs MERN (CSR Comparison)

| Feature | MERN (CSR) | SSR (This Project) |
|----------|------------|--------------------|
| UI | React | EJS |
| Data Fetch | REST API (JSON) | Direct DB query |
| Rendering | Browser | Server |
| State | useState | Page reload |
| Architecture | Separate frontend & backend | Monolithic |

---

# 📚 Why This Project Is Important

This project helps you:

- Strengthen backend fundamentals
- Understand MVC clearly
- Learn how server renders HTML
- Prepare for full-stack interviews
- Build foundation before Next.js


# 📌 Final Conclusion

This is a beginner-friendly SSR application that demonstrates:

✔ MVC architecture  
✔ MongoDB integration  
✔ Dynamic HTML rendering  
✔ Clean project structure  
✔ Real-world backend fundamentals  

Mastering this makes React and MERN much easier to understand.

---

# 👨‍💻 Developed For Learning Purpose

Built for understanding:

Server Side Rendering + MVC + MongoDB integration.

---

