# Design Hub Setup Guide

Complete instructions for setting up and deploying your Design Hub app.

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Initialize Database

The database uses SQLite for local development. Initialize it with:

```bash
npm run db:migrate
```

This creates a `prisma/dev.db` file in your project.

### 3. Set Environment Variables

Create a `.env.local` file with:

```
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_SECRET="your-secret-key-here-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

**Tip:** Generate a secure `NEXTAUTH_SECRET` with:
```bash
openssl rand -base64 32
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to access your app.

## Database Management

### View Database in Studio

```bash
npm run db:studio
```

This opens Prisma Studio at `http://localhost:5555` where you can view and edit data directly.

### Create New Migration

If you modify `prisma/schema.prisma`:

```bash
npm run db:migrate
```

## Deployment to Vercel

### Prerequisites

- GitHub account with your code pushed
- Vercel account (sign up at vercel.com)

### Step 1: Connect Repository

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Select your GitHub repository
4. Click "Import"

### Step 2: Configure Environment Variables

In the Vercel dashboard for your project:

1. Go to "Settings" → "Environment Variables"
2. Add these variables:

```
DATABASE_URL = [choose option below]
NEXTAUTH_SECRET = [generated secret]
NEXTAUTH_URL = https://your-domain.vercel.app
```

### Step 3: Choose a Database

You have several options for production:

#### Option A: PostgreSQL with Neon (Recommended)

1. Sign up at [neon.tech](https://neon.tech)
2. Create a new PostgreSQL project
3. Copy the connection string
4. Update `DATABASE_URL` in Vercel with your Neon connection string
5. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```
6. Push schema: `npm run db:push`

#### Option B: Vercel Postgres (Integrated)

1. In Vercel dashboard, go to "Storage" → "Create" → "Postgres"
2. Follow the setup wizard
3. Environment variables are automatically set

#### Option C: PlanetScale MySQL

1. Create a PlanetScale database
2. Get your connection string
3. Update `DATABASE_URL` in Vercel
4. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

### Step 4: Deploy

1. Push to your GitHub repository
2. Vercel automatically deploys on every push
3. Verify deployment at your Vercel domain

### Step 5: Run Database Migrations

After first deployment, run migrations on production database:

```bash
# Using Vercel CLI
vercel env pull
npm run db:push
```

Or via GitHub Actions CI/CD for automatic migrations.

## Next Steps After Deployment

### 1. Update NextAuth Configuration

For production, update these in Vercel:

- `NEXTAUTH_SECRET` - Use a strong random string (keep it secret!)
- `NEXTAUTH_URL` - Set to your actual domain (not localhost)

### 2. Custom Domain

1. In Vercel dashboard, go to "Settings" → "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

### 3. Email Configuration (Optional)

To send sign-in emails instead of just creating accounts:

1. Install email provider (e.g., SendGrid, Resend, AWS SES)
2. Update `lib/auth.ts` to use an Email provider
3. Add API keys to Vercel environment variables

### 4. Enable Analytics

In Vercel dashboard:
1. Go to "Settings" → "Monitoring"
2. Enable "Web Analytics" for free analytics

## Scaling Features

### Add Storybook Integration

1. Install Storybook
2. Create design system components
3. Link Storybook to Design Hub in Tools Grid

### Enable Team Collaboration

1. Upgrade database to support more users
2. Add team management features
3. Implement role-based access

### File Uploads

1. Set up storage (AWS S3, Vercel Blob, Cloudinary, etc.)
2. Create file upload components
3. Add thumbnail generation

## Troubleshooting

### Database Connection Errors

- Verify `DATABASE_URL` is correct
- Check database service is running/accessible
- Run `npm run db:migrate` to sync schema

### Sign-in Issues

- Verify `NEXTAUTH_SECRET` is set
- Confirm `NEXTAUTH_URL` matches your domain
- Check browser console for errors

### Build Failures

- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Run build locally: `npm run build`

### Vercel Deployment Issues

- Check Vercel logs in dashboard
- Verify all environment variables are set
- Ensure database is accessible from Vercel

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Run production server

# Database
npm run db:migrate       # Create/apply migrations
npm run db:push          # Push schema to database
npm run db:studio        # Open Prisma Studio

# Code Quality
npm run lint             # Run ESLint
npm run lint -- --fix    # Auto-fix linting issues

# Database Inspection
npx prisma validate      # Validate schema
npx prisma generate      # Regenerate Prisma client
```

## Support Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Documentation](https://vercel.com/docs)

## Security Best Practices

1. **Never commit `.env.local`** - Add to `.gitignore`
2. **Rotate secrets regularly** - Generate new `NEXTAUTH_SECRET` periodically
3. **Use HTTPS only** - Vercel provides SSL by default
4. **Validate user input** - Server-side validation on API routes
5. **Enable CSRF protection** - NextAuth includes this by default
6. **Keep dependencies updated** - Run `npm update` regularly

---

You're all set! Your Design Hub is ready to manage your design prototypes. 🚀
