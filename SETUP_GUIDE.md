

## Prerequisites

1. **Node.js** (version 16 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **PostgreSQL** (version 12 or higher)
   - Download from [postgresql.org](https://www.postgresql.org/download/)
   - Remember the credentials you set during installation

3. **Git** (optional, for version control)


### Database Setup

1. **Start PostgreSQL service**
   
2. **Create the database and tables**
   - Run the SQL commands from `event-checkin-frontend/database_setup.sql`
   - Command : psql -U postgres
               CREATE DATABASE eventdb;
               \c eventdb;

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd event-checkin-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   - Copy the sample environment file from frontend directory:
   ```bash
   copy ..\event-checkin-frontend\sampleenv .env
   ```
   
   - Edit the `.env` file with your PostgreSQL credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=your_postgres_username
   DB_PASSWORD=your_postgres_password
   DB_NAME=eventdb
   ```

4. **Start the backend server:**
   ```bash
   npm run start:dev
   ```
   The backend will run on: http://localhost:3001

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd event-checkin-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend application:**
   ```bash
   npm start
   ```
   The frontend will run on: http://localhost:3000

## Verification