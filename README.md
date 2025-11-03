# 🚀 Fastor CRM Backend

An enterprise-grade **Customer Relationship Management (CRM)** backend built using **Node.js**, **Express**, **Sequelize**, and **JWT Authentication**.
Developed as part of the **Fastor Node.js Developer Final Round Assignment**.

---

## 🧠 Overview

This backend powers a complete CRM system where company counselors can:

* 🔹 **Register / Login** securely (JWT auth)
* 🔹 **View public client enquiries**
* 🔹 **Claim enquiries** to convert them into private leads
* 🔹 **View their own claimed enquiries**
* 🔹 Allow clients to **submit enquiries publicly** without authentication

---

## ⚙️ Tech Stack

| Layer              | Technology                   |
| ------------------ | ---------------------------- |
| Backend Framework  | **Node.js + Express**        |
| ORM & Database     | **Sequelize + SQLite**       |
| Authentication     | **JWT (JSON Web Token)**     |
| Environment Config | **dotenv**                   |
| API Testing Tool   | **Thunder Client / Postman** |

---

## 🧩 API Endpoints

| Functionality                    | Endpoint                    | Method  | Auth  |
| -------------------------------- | --------------------------- | ------- | ----- |
| Register Employee                | `/api/auth/register`        | `POST`  | ❌ No  |
| Login Employee                   | `/api/auth/login`           | `POST`  | ❌ No  |
| Submit Enquiry (Public Form)     | `/api/enquiries`            | `POST`  | ❌ No  |
| Get Public (Unclaimed) Enquiries | `/api/enquiries`            | `GET`   | ✅ Yes |
| Claim Enquiry by ID              | `/api/enquiries/:id/assign` | `PATCH` | ✅ Yes |
| Get My (Private) Enquiries       | `/api/enquiries/my`         | `GET`   | ✅ Yes |

---

## 🔄 Business Logic Flow

1. Prospective client fills enquiry form → stored as **Public Enquiry**
2. All counselors can view public enquiries
3. A counselor **claims** an enquiry → becomes **Private Enquiry**
4. Only the assigned counselor can now view it

---

## 🧰 Installation & Setup

```bash
# Clone the repository
git clone https://github.com/rohitkrrai/fastor-crm.git
cd fastor-crm

# Install dependencies
npm install

# Create and configure environment
cp .env.example .env

# Start the development server
node src/server.js
```

✅ Server runs on **[http://localhost:5000](http://localhost:5000)**

---

## 🌱 Seeding Demo Data

You can populate test data instantly using:

```bash
node src/scripts/seed.js
```

This will:

* Create 2 demo users → `alice@fastor.com` & `bob@fastor.com`
* Insert 3 public enquiries

---

## ⚡ API Testing (Thunder Client / Postman)

Import the included file:

```
/thunder/fastor-collection.json
```

Then:

1. Run **Register → Login**
2. Copy the JWT token
3. Set it as variable `token`
4. Test all protected endpoints easily

---

## 🧾 Example `.env`

```env
PORT=5000
JWT_SECRET=fastor_secret_key
DATABASE_URL=sqlite:./database.sqlite
```

---

## 👨‍💻 Author

**Rohit Kumar Rai**
💼 Node.js Developer | Innovator | Tech Enthusiast
📧 [r.krai5001@gmail.com](mailto:r.krai@gmail.com)

---

> ✨ A secure, modular, and production-ready backend crafted for real-world scalability and precision.
