# CreatorStack AI - Full Stack Architecture

## Overview

CreatorStack AI is a comprehensive SaaS application for creators, providing an integrated workspace for development, design, content creation, and AI-powered generation. The app uses Next.js with Supabase for the backend, providing real-time collaboration and secure data management.

---

## Database Schema

### Tables

#### 1. **profiles**
- Extends Supabase auth.users
- Stores user profile information
- **Fields**: `id`, `email`, `full_name`, `avatar_url`, `created_at`, `updated_at`
- **RLS**: Users can only access their own profile

#### 2. **projects**
- Main workspace container for users
- Groups tasks, notes, and AI generations
- **Fields**: `id`, `user_id`, `name`, `description`, `category`, `created_at`, `updated_at`
- **RLS**: Users can only see/edit their own projects

#### 3. **tasks**
- Development, design, or content tasks
- Supports Kanban-style status management
- **Fields**: `id`, `project_id`, `user_id`, `title`, `description`, `priority`, `status`, `category`, `created_at`, `updated_at`
- **Status Values**: `todo`, `in_progress`, `done`
- **Priority Values**: `low`, `medium`, `high`

#### 4. **notes**
- Collaborative workspace notes
- Support for tagging and organization
- **Fields**: `id`, `project_id`, `user_id`, `title`, `content`, `tags` (array), `created_at`, `updated_at`

#### 5. **ai_generations**
- Stores AI-generated content
- Tracks model usage and token consumption
- **Fields**: `id`, `project_id`, `user_id`, `prompt`, `response`, `model`, `type`, `tokens_used`, `created_at`
- **Type Values**: `code`, `design`, `content`, `image`

#### 6. **templates**
- Reusable templates for projects
- Public/private visibility
- **Fields**: `id`, `user_id`, `name`, `description`, `content` (JSON), `category`, `is_public`, `created_at`, `updated_at`

#### 7. **usage_stats**
- Monthly tracking of API usage
- Token consumption monitoring
- **Fields**: `id`, `user_id`, `month_year`, `ai_requests`, `tokens_used`, `created_at`

---

## Backend Architecture

### API Routes

#### Authentication (`/app/api/auth/route.ts`)
- **POST** `/api/auth` - Sign up, sign in, logout
- Handles user authentication
- Creates profile on signup
- Returns user and session data

#### Projects (`/app/api/projects/route.ts`)
- **GET** `/api/projects` - Fetch user's projects
- **POST** `/api/projects` - Create new project
- **PUT** `/api/projects` - Update project
- **DELETE** `/api/projects` - Delete project

#### Tasks (`/app/api/tasks/route.ts`)
- **GET** `/api/tasks?projectId=uuid` - Fetch tasks (optionally filtered by project)
- **POST** `/api/tasks` - Create task
- **PUT** `/api/tasks` - Update task status/details
- **DELETE** `/api/tasks` - Delete task

#### Notes (`/app/api/notes/route.ts`)
- **GET** `/api/notes?projectId=uuid` - Fetch notes
- **POST** `/api/notes` - Create note
- **PUT** `/api/notes` - Update note
- **DELETE** `/api/notes` - Delete note

#### Templates (`/app/api/templates/route.ts`)
- **GET** `/api/templates` - Fetch user's and public templates
- **POST** `/api/templates` - Create template
- **PUT** `/api/templates` - Update template
- **DELETE** `/api/templates` - Delete template

#### AI Generation (`/app/api/ai-generate/route.ts`)
- **POST** `/api/ai-generate` - Generate content using AI
- **GET** `/api/ai-generate?projectId=uuid` - Fetch generation history
- Supports multiple generation types: code, design, content, image
- Integrates with OpenAI API (via Vercel AI Gateway)
- Tracks token usage and stores results

---

## Frontend Architecture

### Components

#### Authentication
- **AuthForm** (`/components/auth-form.tsx`)
  - Sign up and sign in forms
  - Email/password validation
  - Error handling

#### Dashboard
- **Dashboard** (`/components/dashboard.tsx`)
  - Main app interface
  - Project sidebar
  - Tab-based zone navigation
  - User profile section

#### Zones (Creative Workspaces)

**Dev Zone** (`/components/zones/dev-zone.tsx`)
- Kanban board for development tasks
- Task creation and status management
- Priority and category support
- Three columns: To Do, In Progress, Done

**Design Zone** (`/components/zones/design-zone.tsx`)
- AI-powered design suggestion generator
- Prompt-based design guidance
- History tracking of generations
- Real-time AI response display

**Content Zone** (`/components/zones/content-zone.tsx`)
- AI content generation (blog posts, copy)
- Prompt management
- Content history
- Copy/Save functionality

#### Workspace
- **Workspace** (`/components/workspace.tsx`)
  - Collaborative notes
  - Tag support
  - Grid layout for note cards
  - Creation and organization features

---

## Security

### Row Level Security (RLS)
All tables have RLS enabled with policies ensuring:
- Users can only access their own data
- Public templates are visible to all users
- No cross-user data leakage

### Authentication
- Supabase Auth with email/password
- Secure session management
- HTTP-only cookie handling

### Data Validation
- API routes validate user ownership
- Input sanitization
- Type-safe TypeScript interfaces

---

## Environment Variables

Required for production:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
OPENAI_API_KEY=your_openai_key
# OR
AI_GATEWAY_API_KEY=your_vercel_ai_gateway_key
```

---

## Data Flow

### User Creates a Task
1. Frontend: User fills task form in Dev Zone
2. API: POST `/api/tasks` validates user and creates task
3. Database: Task stored with RLS policies applied
4. Frontend: Dashboard updates with new task

### AI Generation
1. Frontend: User enters prompt in Design/Content Zone
2. API: POST `/api/ai-generate` validates project ownership
3. AI Service: OpenAI API called with system prompt
4. Database: Generation stored, usage stats updated
5. Frontend: Result displayed to user

### Project Organization
1. Frontend: User creates/selects project
2. Database: All tasks, notes, generations tied to project
3. UI: Sidebar shows all user projects

---

## Deployment

### Vercel Deployment
```bash
# Install dependencies
npm install

# Deploy to Vercel
vercel deploy
```

### Environment Setup
1. Connect Supabase database
2. Set up Supabase Auth
3. Configure OpenAI API key or Vercel AI Gateway
4. Add environment variables in Vercel dashboard

---

## Key Features

✅ **Multi-Zone Workspace**
- Dev Zone for coding tasks
- Design Zone for UI/UX guidance
- Content Zone for writing
- Workspace for collaboration

✅ **AI Integration**
- Context-aware content generation
- Multiple generation types
- Token usage tracking
- History management

✅ **Project Management**
- Kanban boards
- Task tracking
- Priority management
- Status workflow

✅ **Collaboration**
- Shared workspace
- Notes with tags
- Template sharing
- Public/private templates

✅ **Security**
- Row Level Security
- User authentication
- Data encryption
- Audit trails

---

## Future Enhancements

- Real-time collaboration with WebSockets
- Advanced AI models (GPT-4 Turbo, Claude)
- Image generation integration
- Team workspaces
- Advanced analytics
- Webhook integrations
- API rate limiting
- Custom templates library
