# Doctor Appointment Management System

A full-stack application for managing doctor appointments with a NextJS frontend, NestJS backend, and MySQL database using Prisma ORM.

## Features

- 🔐 **Authentication**: JWT-based login system with secure password hashing
- 📅 **Appointment Management**: Create, read, update, and delete appointments
- 🛡️ **Protected Routes**: Secure API endpoints with JWT authentication
- 🎨 **Modern UI**: Beautiful, responsive interface built with Tailwind CSS
- 📱 **Mobile Friendly**: Responsive design that works on all devices
- 🔄 **Real-time Updates**: Instant UI updates with proper error handling

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling with validation
- **Zod** - Schema validation
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons
- **Date-fns** - Date manipulation

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe development
- **JWT** - JSON Web Token authentication
- **Passport** - Authentication middleware
- **bcryptjs** - Password hashing
- **Class Validator** - Request validation
- **Prisma** - Database ORM

### Database
- **MySQL** - Relational database
- **Prisma ORM** - Type-safe database client

## Project Structure

```
doctor/
├── frontend/                 # NextJS frontend application
│   ├── src/
│   │   ├── app/             # App router pages
│   │   ├── contexts/        # React contexts
│   │   └── lib/             # Utility functions and API
│   └── package.json
├── backend/                  # NestJS backend application
│   ├── src/
│   │   ├── auth/            # Authentication module
│   │   ├── appointments/    # Appointments module
│   │   ├── prisma/          # Database service
│   │   └── main.ts          # Application entry point
│   ├── prisma/              # Database schema and migrations
│   └── package.json
└── package.json             # Root workspace configuration
```

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MySQL** (v8.0 or higher)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Database Setup

1. **Start MySQL server** and create a database:
   ```sql
   CREATE DATABASE doctor_app;
   ```

2. **Update database connection** in `backend/.env`:
   ```env
   DATABASE_URL="mysql://username:password@localhost:3306/doctor_app"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   JWT_EXPIRES_IN="24h"
   ```

3. **Generate and run database migrations**:
   ```bash
   cd backend
   npx prisma generate
   npx prisma db push
   ```

### 3. Start the Application

#### Option 1: Run Both Services (Recommended)
From the root directory:
```bash
npm run dev
```

#### Option 2: Run Services Separately

**Backend (Port 3001):**
```bash
cd backend
npm run start:dev
```

**Frontend (Port 3000):**
```bash
cd frontend
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

### Appointments (Protected)
- `GET /appointments` - Get all appointments
- `GET /appointments/:id` - Get specific appointment
- `POST /appointments` - Create new appointment
- `PATCH /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Delete appointment

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Manage Appointments**: 
   - Create new appointments with title, description, and date/time
   - View all your appointments in a beautiful grid layout
   - Edit appointment details
   - Delete appointments
3. **Status Management**: Appointments have different statuses (Pending, Confirmed, Cancelled, Completed)

## Environment Variables

### Backend (.env)
```env
DATABASE_URL="mysql://username:password@localhost:3306/doctor_app"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="24h"
```

## Development

### Database Commands
```bash
# Generate Prisma client
npx prisma generate

# Push schema changes to database
npx prisma db push

# Open Prisma Studio (database GUI)
npx prisma studio

# Reset database
npx prisma db push --force-reset
```

### Useful Scripts
```bash
# Install all dependencies
npm run install:all

# Build both applications
npm run build

# Start development servers
npm run dev
```

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Request validation with class-validator
- **CORS Protection**: Configured for frontend domain
- **Protected Routes**: JWT guards on sensitive endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License. 