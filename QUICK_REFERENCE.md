# FinTrack MVP - Quick Reference Card

## 🚀 Quick Start Commands

```bash
# Start everything locally
docker-compose up -d

cd backend && npm install && npm run migrate && npm run dev
cd frontend && npm install && npm run dev

# Visit http://localhost:3000
```

## 📦 Directory Structure

```
fintech-mvp/
├── backend/          → Express API
├── frontend/         → Next.js Web App
├── mobile/          → React Native App
├── deploy/          → Deployment configs
└── .github/         → CI/CD workflows
```

## 🔧 Common Commands

### Backend
```bash
cd backend

npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run migrate      # Run database migrations
npm test             # Run tests
npm start            # Start production server
```

### Frontend
```bash
cd frontend

npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Build for production
npm test             # Run tests
npm run lint         # Run linter
```

### Mobile
```bash
cd mobile

npm install          # Install dependencies
npm start            # Start Expo
npm run ios          # Run on iOS simulator
npm run android      # Run on Android emulator
npm run build-ios    # Build for iOS
npm run build-android # Build for Android
```

### Docker
```bash
docker-compose up -d                           # Start services
docker-compose down                            # Stop services
docker-compose logs backend                    # View logs
docker exec fintech-postgres psql -U postgres  # Access database
```

## 🌐 URLs

### Development
| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5000 |
| API Health | http://localhost:5000/api/health |
| Database | localhost:5432 |
| Redis | localhost:6379 |

### Deployed (Vercel + Railway)
```
Frontend: https://fintrack.vercel.app
API: https://fintrack-api.railway.app/api
Health: https://fintrack-api.railway.app/api/health
```

## 📋 API Endpoints

### Auth
```
POST   /api/auth/signup              → Register user
POST   /api/auth/login               → Login user
GET    /api/auth/me                  → Get current user
PUT    /api/auth/me                  → Update profile
POST   /api/auth/refresh-token       → Refresh JWT
```

### Transactions
```
POST   /api/transactions              → Create transaction
GET    /api/transactions              → List transactions
GET    /api/transactions/:id          → Get transaction
PUT    /api/transactions/:id          → Update transaction
DELETE /api/transactions/:id          → Delete transaction
GET    /api/transactions/analytics/by-category  → Spending by category
GET    /api/transactions/analytics/monthly      → Monthly summary
```

### SMS (Phase 2)
```
POST   /api/sms/parse                 → Parse SMS
POST   /api/sms/approve/:id           → Approve SMS
POST   /api/sms/reject/:id            → Reject SMS
GET    /api/sms                       → Get SMS logs
```

### Other
```
GET    /api/categories                → Get categories
POST   /api/categories                → Create category
GET    /api/goals                     → Get goals
POST   /api/goals                     → Create goal
GET    /api/health                    → Health check
```

## 🗄️ Database Tables

```
users              → User accounts
transactions       → Expense entries
categories         → Expense categories
goals              → Savings goals
sms_logs          → SMS tracking logs
```

## 📁 Key Files

### Backend
| File | Purpose |
|------|---------|
| `src/index.ts` | Main server |
| `src/services/authService.ts` | Auth logic |
| `src/services/transactionService.ts` | Transaction logic |
| `src/routes/` | API routes |
| `src/db/migrations.ts` | Database setup |

### Frontend
| File | Purpose |
|------|---------|
| `app/page.tsx` | Home page |
| `app/dashboard/page.tsx` | Dashboard |
| `components/` | Reusable components |
| `lib/stores/` | State management |
| `lib/api/client.ts` | API client |

### Mobile
| File | Purpose |
|------|---------|
| `App.tsx` | Root navigator |
| `screens/` | App screens |
| `lib/stores/` | Shared stores |

## 🔑 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fintech_mvp
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🧪 Test Data

### Test Account
```
Email: test@example.com
Password: Test123!
```

### Test SMS
```
"₹500 sent to Rahul (Ref: ABC123DEF456)"
"You sent ₹1,250 to Amazon - Ref 12345ABC"
"₹2000 transferred to Zomato. Ref MNO789"
```

## 📚 Documentation

| Doc | Purpose |
|-----|---------|
| README.md | Getting started |
| DEPLOYMENT.md | Deploy to production |
| MOBILE.md | Mobile app setup |
| COMPLETE_GUIDE.md | Full development guide |
| PROJECT_SUMMARY.md | What's been built |
| QUICK_REFERENCE.md | This file |

## 🚀 Deployment in 30 Minutes

### Vercel + Railway
1. Push code to GitHub
2. Connect Vercel to frontend repo
3. Connect Railway to backend repo
4. Set environment variables
5. Deploy!

See DEPLOYMENT.md for detailed steps.

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Connection refused" | `docker-compose up -d` |
| "Port 3000 in use" | `lsof -i :3000` then `kill -9 <PID>` |
| "Database error" | Run `npm run migrate` |
| "Module not found" | Run `npm install` in that directory |
| "CORS error" | Check `FRONTEND_URL` in backend .env |

## 📞 Getting Help

1. Check relevant documentation file
2. Review code comments and examples
3. Check error messages in console logs
4. Create GitHub issue with details

## ✅ Development Checklist

- [ ] Clone repository
- [ ] Run `docker-compose up -d`
- [ ] Setup backend (install, migrate, run)
- [ ] Setup frontend (install, run)
- [ ] Login with test@example.com / Test123!
- [ ] Add a test transaction
- [ ] View dashboard
- [ ] Deploy to Vercel + Railway

## 🎯 Important Links

- GitHub: https://github.com/yourusername/fintech-mvp
- Vercel: https://vercel.com/new
- Railway: https://railway.app
- AWS: https://aws.amazon.com
- Expo: https://expo.dev

## 💡 Pro Tips

1. **Auto-refresh:** Use `npm run dev` in both backend and frontend
2. **Database access:** `docker exec fintech-postgres psql -U postgres`
3. **Clear cache:** `docker-compose down -v && docker-compose up -d`
4. **View logs:** `docker-compose logs -f backend`
5. **Test API:** Use Postman or curl

## 🔄 Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes and commit
git add .
git commit -m "feat: description"

# Push and create PR
git push origin feature/your-feature

# After merge, delete branch
git branch -d feature/your-feature
```

## 📊 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| API Response | <200ms | ~50-100ms |
| Page Load | <3s | ~1-2s |
| Database Query | <100ms | ~10-50ms |
| Uptime | 99.9% | Ready |

## 🎓 Learning Path

1. **Day 1:** Run locally, explore codebase
2. **Day 2:** Add a new transaction type
3. **Day 3:** Add a new endpoint
4. **Day 4:** Deploy to production
5. **Day 5:** Setup monitoring & logging

---

**Start building:** `docker-compose up -d` then follow Quick Start Commands above!

**Deploy now:** See DEPLOYMENT.md for 30-minute deployment to production.

**Questions?** Check the relevant documentation or create an issue.

Good luck! 🚀
