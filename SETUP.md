# CreatorStack AI - Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Supabase account (https://supabase.com)
- OpenAI API key or Vercel AI Gateway access

---

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd creatorstack-ai

# Install dependencies
npm install
```

---

## Step 2: Set Up Supabase

### Create a Supabase Project
1. Go to https://supabase.com and sign up
2. Create a new project
3. Wait for the project to initialize
4. Get your credentials from Project Settings:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `Anon Public Key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Create Database Tables

1. Go to SQL Editor in your Supabase dashboard
2. Create a new query
3. Copy and paste the entire contents of `/scripts/setup-supabase.sql`
4. Click "Run" to execute all the migrations

Alternatively, if you have access to the Supabase CLI:
```bash
supabase db push
```

---

## Step 3: Configure Authentication

1. In Supabase dashboard, go to **Authentication** > **Providers**
2. Enable **Email** (it should be enabled by default)
3. Configure email templates if needed (optional)

### Set Redirect URLs
1. Go to **Authentication** > **URL Configuration**
2. Add your app URLs:
   - Development: `http://localhost:3000`
   - Production: `https://yourdomain.com`

---

## Step 4: Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here

# AI API - Choose one option:

# Option A: OpenAI Direct
OPENAI_API_KEY=sk-your-openai-key

# Option B: Vercel AI Gateway (Recommended)
AI_GATEWAY_API_KEY=your_vercel_ai_gateway_key
```

### Getting AI API Keys

**OpenAI:**
1. Go to https://platform.openai.com/account/api-keys
2. Create a new API key
3. Add it to your `.env.local`

**Vercel AI Gateway:**
1. Go to your Vercel project settings
2. Configure AI Gateway integrations
3. Get your gateway key

---

## Step 5: Run Locally

```bash
# Start development server
npm run dev

# App will be available at http://localhost:3000
```

---

## Step 6: Test the Application

1. **Sign Up**: Create a new account with email/password
2. **Create Project**: Add a project from the sidebar
3. **Dev Zone**: Create and manage tasks
4. **Design Zone**: Generate design suggestions with AI
5. **Content Zone**: Generate blog posts/content
6. **Workspace**: Add collaborative notes

---

## Deployment to Vercel

### Option 1: Git Integration (Recommended)

1. Push your code to GitHub
2. Go to https://vercel.com and sign in
3. Click "Add New..." > "Project"
4. Import your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY` or `AI_GATEWAY_API_KEY`
6. Click "Deploy"

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables when prompted
```

---

## Troubleshooting

### Issue: "Tenant or user not found" error
**Solution**: Ensure your Supabase project is correctly initialized and the database migration has been run.

### Issue: "Auth not working"
**Solution**:
1. Check that email provider is enabled in Supabase
2. Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set correctly
3. Clear browser cookies and try again

### Issue: "AI generation fails"
**Solution**:
1. Verify your OpenAI API key or AI Gateway key is valid
2. Check that you have sufficient API credits
3. Ensure `OPENAI_API_KEY` or `AI_GATEWAY_API_KEY` is set
4. Check API rate limits

### Issue: "Tasks not saving"
**Solution**:
1. Check browser console for errors
2. Verify RLS policies are applied in Supabase
3. Check that user is authenticated
4. Verify project exists and belongs to current user

### Issue: "CORS errors"
**Solution**:
1. Ensure API routes are in `/app/api` folder
2. Verify Supabase URL is correct
3. Check CORS settings in Supabase dashboard (usually not needed)

---

## Database Backup

### Manual Backup
1. Go to Supabase dashboard
2. Project Settings > Backups
3. Click "Back up now"

### Automated Backups
Supabase automatically backs up your database. Configure settings in:
Project Settings > Backups

---

## Monitoring & Analytics

### View API Logs
1. Supabase dashboard > Logs > Request/Response logs
2. Filter by API route to debug issues

### Monitor Token Usage
- Check `/api/ai-generate` logs for token counts
- View `usage_stats` table for monthly tracking

---

## Security Checklist

- [ ] Change default Supabase passwords
- [ ] Enable MFA in Supabase
- [ ] Set rate limits on API routes
- [ ] Review RLS policies
- [ ] Set up CORS properly
- [ ] Use HTTPS in production
- [ ] Rotate API keys regularly
- [ ] Monitor for suspicious activity

---

## Support

For issues or questions:
1. Check Supabase docs: https://supabase.com/docs
2. OpenAI documentation: https://platform.openai.com/docs
3. Next.js docs: https://nextjs.org/docs

---

## License

This project is open source and available under the MIT License.
