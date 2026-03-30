# FinTrack - Fintech MVP

A simple, fast expense tracking application built with React/Next.js and Express/Node.js.

## Features (MVP)

✅ **User Authentication** - Signup/Login with email & password
✅ **Manual Expense Tracking** - Add expenses with category, amount, date
✅ **Spending Dashboard** - Visual charts showing spending by category
✅ **Transaction List** - View, delete transactions
✅ **Monthly Summary** - Total spent, transaction count, average transaction
✅ **Responsive Design** - Works on desktop, tablet, mobile

## Tech Stack

**Frontend:**
- Next.js 14 (React 18)
- TypeScript
- Tailwind CSS
- Zustand (state management)
- Recharts (data visualization)
- Axios (HTTP client)

**Backend:**
- Express.js
- TypeScript
- PostgreSQL (database)
- JWT (authentication)
- bcryptjs (password hashing)

**Infrastructure:**
- Docker & Docker Compose
- PostgreSQL 15
- Redis (for future features)

## Quick Start (5 minutes)

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- Git

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo>
cd fintech-mvp

# Start PostgreSQL and Redis
docker-compose up -d

# Verify containers are running
docker-compose ps
```

### 2. Setup Backend

```bash
cd backend

# Copy environment file
cp .env.example .env

# Install dependencies
npm install

# Run database migrations
npm run migrate

# Start backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Setup Frontend (in a new terminal)

```bash
cd frontend

# Copy environment file
cp .env.example .env.local

# Install dependencies
npm install

# Start frontend server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. Access the App

- **Home:** http://localhost:3000
- **Sign Up:** http://localhost:3000/auth/signup
- **Login:** http://localhost:3000/auth/login
- **Dashboard:** http://localhost:3000/dashboard (after login)
- **API Health:** http://localhost:5000/api/health

## Test Credentials

**Use any email and password to sign up:**
- Email: test@example.com
- Password: Test123!

## Project Structure

```
fintech-mvp/
├── backend/
│   ├── src/
│   │   ├── db/
│   │   │   ├── connection.ts
│   │   │   ├── migrations.ts
│   │   │   └── seeds.ts
│   │   ├── services/
│   │   │   ├── authService.ts
│   │   │   └── transactionService.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   └── transactionRoutes.ts
│   │   ├── middleware/
│   │   │   └── authMiddleware.ts
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── Dockerfile
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx (home)
│   │   ├── auth/
│   │   │   ├── signup/page.tsx
│   │   │   └── login/page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/ (Button, Input, Card)
│   │   ├── auth/ (SignupForm, LoginForm, ProtectedRoute)
│   │   ├── transactions/ (AddTransactionForm, TransactionList)
│   │   └── dashboard/ (SpendingDashboard)
│   ├── lib/
│   │   └── stores/ (authStore, transactionStore)
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── .env.example
│
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication
```
POST   /api/auth/signup           - Register new user
POST   /api/auth/login            - Login user
POST   /api/auth/refresh-token    - Refresh JWT token
GET    /api/auth/me               - Get current user
PUT    /api/auth/me               - Update user profile
```

### Transactions
```
POST   /api/transactions                 - Create transaction
GET    /api/transactions                 - List transactions (with filters)
GET    /api/transactions/:id             - Get single transaction
PUT    /api/transactions/:id             - Update transaction
DELETE /api/transactions/:id             - Delete transaction
GET    /api/transactions/analytics/by-category  - Get spending by category
GET    /api/transactions/analytics/monthly      - Get monthly summary
GET    /api/transactions/analytics/trend       - Get 12-month trend
```

## Database Schema

### Users Table
```sql
- id (UUID, PRIMARY KEY)
- email (VARCHAR, UNIQUE)
- password_hash (VARCHAR)
- first_name (VARCHAR)
- last_name (VARCHAR)
- monthly_budget (DECIMAL)
- currency (VARCHAR, DEFAULT 'INR')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Transactions Table
```sql
- id (UUID, PRIMARY KEY)
- user_id (UUID, FOREIGN KEY)
- amount (DECIMAL)
- category (VARCHAR)
- description (VARCHAR)
- merchant_name (VARCHAR)
- payment_method (VARCHAR)
- transaction_date (DATE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Categories Table
```sql
- id (UUID, PRIMARY KEY)
- user_id (UUID, FOREIGN KEY)
- name (VARCHAR)
- emoji (VARCHAR)
- is_system (BOOLEAN)
- created_at (TIMESTAMP)
```

## Development

### Database Migrations

```bash
cd backend
npm run migrate   # Run migrations
npm run seed      # Seed default data
```

### Environment Variables

**Backend (.env):**
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fintech_mvp
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-secret-key
JWT_EXPIRE=15m
REFRESH_TOKEN_SECRET=your-refresh-secret
REFRESH_TOKEN_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env.local):**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Troubleshooting

### "Connection refused" - PostgreSQL
```bash
# Check if containers are running
docker-compose ps

# Start containers if needed
docker-compose up -d

# Check logs
docker-compose logs postgres
```

### "EADDRINUSE: address already in use :::3000"
```bash
# Kill process on port 3000
lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### "Database migrations failed"
```bash
# Reset database
docker-compose down -v
docker-compose up -d

# Re-run migrations
npm run migrate
```

### "JWT token expired"
Clear localStorage and login again:
```javascript
localStorage.clear()
```

## Deployment

### Frontend (Vercel)
```bash
# Push to GitHub
git push origin main

# Connect repo to Vercel dashboard
# Set environment variable:
# NEXT_PUBLIC_API_URL=https://your-api.com/api
```

### Backend (Railway / AWS)
```bash
# Build Docker image
docker build -t fintech-backend ./backend

# Push to registry
docker push your-registry/fintech-backend:latest

# Deploy on Railway/AWS/etc
```

## Next Steps (Phase 2)

- [ ] Bill Scanner (OCR)
- [ ] UPI Auto-Tracking (SMS parsing)
- [ ] Group Expense Splitting
- [ ] FinBot (AI Chatbot)
- [ ] Mobile App (React Native)
- [ ] Advanced Analytics
- [ ] Goal Tracking

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or feedback:
- Email: support@fintrack.app
- GitHub Issues: [Create an issue](https://github.com/your-repo/issues)

---

**Built with ❤️ for smarter expense tracking**
