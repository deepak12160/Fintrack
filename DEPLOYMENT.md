# Deployment Guide - FinTrack MVP

Complete guide to deploy FinTrack to production.

## Overview

We'll deploy:
- **Frontend**: Vercel (automatic, free)
- **Backend**: Railway.app (simple, affordable)
- **Database**: Railway PostgreSQL (included)

**Total Cost**: ~$5-10/month

## Prerequisites

- GitHub account
- Vercel account (free)
- Railway account (free)
- Credit card (for paid services)

## Step 1: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: FinTrack MVP"

# Create new repository on GitHub
# https://github.com/new

# Push code
git remote add origin https://github.com/YOUR_USERNAME/fintech-mvp.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend to Railway

### 2.1 Create Railway Project

1. Go to https://railway.app
2. Click "Start New Project"
3. Select "Deploy from GitHub"
4. Connect GitHub account
5. Select `fintech-mvp` repository
6. Select `backend` directory

### 2.2 Add PostgreSQL Database

1. In Railway dashboard, click "+ New"
2. Select "PostgreSQL"
3. Connect to your project

### 2.3 Configure Environment Variables

In Railway project settings:

```
PORT=5000
NODE_ENV=production
DB_HOST=${{ Postgres.PGHOST }}
DB_PORT=${{ Postgres.PGPORT }}
DB_NAME=${{ Postgres.PGDATABASE }}
DB_USER=${{ Postgres.PGUSER }}
DB_PASSWORD=${{ Postgres.PGPASSWORD }}
JWT_SECRET=your-very-long-random-secret-key (generate: openssl rand -base64 32)
REFRESH_TOKEN_SECRET=another-very-long-random-secret (generate: openssl rand -base64 32)
FRONTEND_URL=https://fintrack.vercel.app (update after frontend deployment)
```

### 2.4 Run Database Migrations

Railway automatically runs migrations. If not:

```bash
# SSH into Railway container
railway shell

# Run migrations
npm run migrate
```

### 2.5 Get Backend URL

- Railway assigns a URL automatically
- Format: `https://fintech-backend.up.railway.app`
- Copy this URL for frontend configuration

## Step 3: Deploy Frontend to Vercel

### 3.1 Deploy to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Import GitHub repository
4. Select `frontend` directory
5. Click "Deploy"

### 3.2 Configure Environment Variables

In Vercel project settings:

```
NEXT_PUBLIC_API_URL=https://fintech-backend.up.railway.app/api
```

(Use the backend URL from Step 2.5)

### 3.3 Redeploy after Environment Changes

After adding environment variables, Vercel auto-rebuilds. If not:

1. Go to Vercel project
2. Click "Deployments"
3. Click "Redeploy" on latest deployment

### 3.4 Get Frontend URL

- Vercel assigns a URL automatically
- Format: `https://fintrack.vercel.app`
- Or use custom domain

## Step 4: Update Backend FRONTEND_URL

Now that frontend is deployed:

1. Go back to Railway backend project
2. Update environment variable:
   ```
   FRONTEND_URL=https://fintrack.vercel.app
   ```
3. Railway auto-redeploys

## Step 5: Test Production

### Frontend Tests
```bash
# Visit frontend
https://fintrack.vercel.app

# Test signup
- Create account with test@example.com
- Add expenses
- View dashboard
```

### Backend Tests
```bash
# Health check
curl https://fintech-backend.up.railway.app/api/health

# Test signup
curl -X POST https://fintech-backend.up.railway.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"prod@example.com","password":"Test123!","firstName":"Prod"}'
```

## Common Issues & Solutions

### "Connection refused" at Railway PostgreSQL

```bash
# Wait a few minutes for Railway to initialize PostgreSQL
# Then redeploy backend
```

### CORS errors

Check backend `FRONTEND_URL` environment variable matches your Vercel URL exactly.

### "Database migrations failed"

Railway doesn't auto-run migrations. SSH and run manually:

```bash
railway shell
npm run migrate
```

### Frontend shows API errors

1. Check `NEXT_PUBLIC_API_URL` environment variable
2. Verify backend is deployed and healthy
3. Check CORS headers in backend

## Monitoring & Logs

### View Backend Logs
```bash
# Via Railway CLI
railway logs

# Via Railway Web
1. Go to Railway project
2. Click "Deployments"
3. Click "View Logs"
```

### View Frontend Logs
```bash
# Via Vercel Web
1. Go to Vercel project
2. Click "Deployments"
3. Click on deployment
4. Click "Runtime Logs"
```

### Monitor Errors
- Backend: Railway includes error tracking
- Frontend: Vercel includes error tracking
- Or add Sentry: https://sentry.io

## Continuous Deployment

### Setup GitHub Actions (Optional)

1. Create `.github/workflows/deploy.yml` (included in repo)
2. Add secrets to GitHub:
   - `VERCEL_TOKEN`: Get from Vercel account settings
   - `VERCEL_ORG_ID`: From Vercel project
   - `VERCEL_PROJECT_ID`: From Vercel project
   - `RAILWAY_TOKEN`: Get from Railway account settings

3. Now on every push to `main`:
   - Tests run
   - Frontend deploys to Vercel
   - Backend deploys to Railway

## Scaling (Future)

### Database
- Railway PostgreSQL scales automatically
- Backups available

### Backend
- Railway auto-scales containers
- Add Redis for caching

### Frontend
- Vercel auto-scales edge servers
- CDN included worldwide

## Cost Breakdown

| Service | Free Tier | Production | Monthly |
|---------|-----------|-----------|---------|
| Vercel (Frontend) | ✅ Included | Included | $0 |
| Railway (Backend) | ✅ $5/month free | $15+ | $15+ |
| Railway (PostgreSQL) | ✅ $10/month free | $15+ | $15+ |
| **Total** | **$0** | **$30+** | **$30+** |

## Next Steps

1. **Setup monitoring**: Add Sentry for error tracking
2. **Setup analytics**: Add PostHog/Mixpanel
3. **Setup backups**: Enable automatic database backups
4. **Setup CDN**: Add Cloudflare (optional)
5. **Custom domain**: Setup custom domain on Vercel
6. **SSL certificate**: Vercel handles automatically

## Rollback

If deployment has issues:

### Vercel Rollback
1. Go to Vercel project → Deployments
2. Click "Promote to Production" on previous version

### Railway Rollback
1. Go to Railway project → Deployments
2. Click "Rollback" on previous deployment

## Support

- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- GitHub Actions: https://docs.github.com/en/actions
