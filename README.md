CivicFix
Smart City Issue Reporting Platform (Gov-Tech | MERN)

CivicFix is a full-stack Gov-Tech web application that enables citizens to report, track, and resolve public issues such as road damage, garbage collection, water supply, and electricity problems.
The platform provides role-based dashboards for Citizens, Authorities, and Admins to ensure transparency, accountability, and efficient issue resolution.

🚀 Features
👤 Citizen

Report civic issues with category and description

Track issue status in real time

View issue history and updates

🏢 Authority

View assigned issues in their jurisdiction

Update issue status (Pending → In Progress → Resolved)

Manage and resolve reported problems efficiently

🛡️ Admin

Monitor all reported issues across the system

Manage users and authorities

Oversee platform activity and issue analytics

🔐 Authentication & Authorization

Secure JWT-based authentication

Role-based access control (Citizen / Authority / Admin)

Protected backend APIs using middleware

🔄 Issue Lifecycle Workflow
Pending → In Progress → Resolved


Each issue follows a clear workflow with real-time status updates, ensuring transparency for all users.

🛠️ Tech Stack
Frontend

React.js

Tailwind CSS

Axios

Backend

Node.js

Express.js

MongoDB

JWT Authentication

Tools & Utilities

Git & GitHub

Postman (API testing)

REST APIs

🧱 Architecture

MVC-based backend architecture

Modular and scalable folder structure

Secure middleware for authentication and authorization

RESTful API design

📂 Project Structure (High-Level)
CivicFix/
│
├── client/        # React frontend
│   ├── components/
│   ├── pages/
│   └── services/
│
├── server/        # Node.js backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── config/
│
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/civicfix.git
cd civicfix

2️⃣ Backend Setup
cd server
npm install
npm run dev

3️⃣ Frontend Setup
cd client
npm install
npm run dev

🌐 Environment Variables

Create a .env file in the backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

🎯 Use Cases

Smart city governance

Digital complaint management systems

E-governance platforms

Municipal issue tracking

📌 Future Enhancements

Image upload for issues

Location-based issue reporting (Maps)

Admin analytics dashboard

Email / SMS notifications

👨‍💻 Author

Nihal Srivastava
