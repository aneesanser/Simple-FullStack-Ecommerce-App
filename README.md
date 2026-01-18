# Nexus E-Commerce App 🚀

A modern, scalable full-stack e-commerce platform built with Next.js, Node.js, and PostgreSQL.

## ✨ Features

- **Frontend**: Next.js 15, React, Tailwind CSS, React Query
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose
- **Authentication**: JWT-based auth with protected routes
- **Image Uploads**: Integrated product image management

## 🛠️ Project Structure

```text
.
├── client/           # Next.js frontend
├── server/           # Node.js backend
├── docker-compose.yml # Docker configuration
└── README.md         # This file
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (running)

### Installation & Setup

1. **Clone the repository** (if you've already added the remote):
   ```bash
   git clone <your-repo-url>
   cd e-commerce-app
   ```

2. **Start the Database & Backend**:
   Run the following in the root directory:
   ```bash
   docker-compose up -d
   ```
   This will spin up the PostgreSQL database and the Express server.

3. **Start the Frontend**:
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The app will be available at [http://localhost:3000](http://localhost:3000).

## 🔑 Default Credentials

- **Username**: `admin`
- **Password**: `password123`

The database initializes with this user automatically on first run.

## 📦 Tech Stack

- **UI Framework**: [Next.js](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [React Query](https://tanstack.com/query)
- **API**: Express.js
- **Database**: PostgreSQL with `pg`
- **DevOps**: Docker
