# Nexus E-Commerce App

## Setup

### Prerequisites
- Node.js
- Docker (Ensure Docker Desktop is running)

### Database & Backend
1. Make sure Docker Desktop is open and running.
2. In the root directory, run:
   ```bash
   docker-compose up -d
   ```
   This will start the PostgreSQL database and the Backend server.
   
   *Alternative (Run Backend Locally):*
   - Ensure Postgres is running locally on port 5432.
   - `cd server`
   - `npm install`
   - `npm run dev`

### Frontend
1. Open a new terminal.
2. Navigate to the client:
   ```bash
   cd client
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

### Default Credentials
- **Username:** `admin`
- **Password:** `password123`

The database will be automatically initialized with this user when the server starts successfully.
