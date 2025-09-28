# 🏋️‍♂️ FitPass

**FitPass** is a multi-tenant web platform that connects **gyms, trainers, and fitness enthusiasts**.  
It helps gyms and personal trainers manage subscriptions, training programs, bookings, and check-ins — all in one place.

## ✨ Key Features

- 👥 **Multi-Gym Management** – onboard and manage multiple gyms and their trainers.
- 💳 **Subscriptions & Payments** – flexible membership plans with integrated payments.
- 📅 **Booking & Scheduling** – users can book group or private training sessions.
- 📲 **QR-Based Check-In** – quick and secure access for members using QR codes.
- 📈 **Analytics & Reporting** – insights for gyms and trainers.
- 🔔 **Notifications** – reminders for bookings, expiring subscriptions, and promotions.
- 🌍 **Multi-Language & PWA Support** – accessible worldwide with offline-ready features.
- 🔒 **Secure Authentication** – MFA-enabled login with role-based access.

---

## 🧑‍💻 User Roles

- **Platform Admin**
  - Manages global settings, gyms, and compliance.
- **Gym Admin**
  - Manages gym profile, trainers, classes, subscriptions, and revenue.
- **Trainer**
  - Creates training programs, manages clients, tracks attendance.
- **User (Member)**
  - Joins gyms, purchases subscriptions, books sessions, checks in via QR code.
- **Staff**
  - Scans QR codes and manages on-site access & attendance.

---

## 🛠️ Tech Stack (Proposed)

| Layer          | Technology                                  |
|----------------|----------------------------------------------|
| Frontend       | React with TypeScript (PWA-ready) |
| State Mgmt     | React Query       |
| Backend        | Node.js / NestJS |
| API            | rest api                     |
| Auth           | Auth0 with MFA               |
| Payments       | Stripe or Paddle                             |
| Storage        | AWS S3 / Cloudflare R2 (for images, docs)    |
| Database       | PostgreSQL / DynamoDB                        |
| Realtime       | WebSockets (for bookings & notifications)   |
| QR Scanning    | Web-based (e.g., @zxing/browser)             |

---

## 📦 Core Modules

1. **Authentication & User Management**
2. **Gym & Trainer Management**
3. **Subscriptions & Payments**
4. **Booking & Scheduling**
5. **Training Programs & Records**
6. **QR Check-In & Access Control**
7. **Notifications & Reminders**
8. **Analytics & Reporting**

---

## 🚀 Getting Started (Development)

### Prerequisites
- Node.js (>=18.x)
- Yarn or npm
- PostgreSQL or chosen database
- AWS / Stripe credentials for integrations

### Installation
```bash
git clone https://github.com/your-org/fitpass.git
cd fitpass
npm install
