# CreatorStack AI - API Documentation

## Base URL

```
http://localhost:3000/api
```

All requests require valid Supabase authentication. The user must be logged in.

---

## Authentication Endpoints

### Sign Up

```
POST /auth
```

**Request Body:**
```json
{
  "action": "signup",
  "email": "user@example.com",
  "password": "securepassword123",
  "full_name": "John Doe"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "app_metadata": {},
    "user_metadata": {},
    "aud": "authenticated",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### Sign In

```
POST /auth
```

**Request Body:**
```json
{
  "action": "signin",
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "user": { /* user object */ },
  "session": { /* session token */ }
}
```

---

### Logout

```
POST /auth
```

**Request Body:**
```json
{
  "action": "logout"
}
```

**Response (200):**
```json
{
  "success": true
}
```

---

### Get Current User

```
GET /auth
```

**Response (200):**
```json
{
  "user": { /* user object */ },
  "profile": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "avatar_url": null,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

## Projects Endpoints

### List Projects

```
GET /projects
```

**Response (200):**
```json
{
  "projects": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "name": "My First Project",
      "description": "Project description",
      "category": null,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### Create Project

```
POST /projects
```

**Request Body:**
```json
{
  "name": "My New Project",
  "description": "Optional description",
  "category": "web" // optional
}
```

**Response (201):**
```json
{
  "project": {
    "id": "uuid",
    "user_id": "uuid",
    "name": "My New Project",
    "description": "Optional description",
    "category": "web",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### Update Project

```
PUT /projects
```

**Request Body:**
```json
{
  "id": "project-uuid",
  "name": "Updated Name",
  "description": "Updated description",
  "category": "web"
}
```

**Response (200):**
```json
{
  "project": { /* updated project */ }
}
```

---

### Delete Project

```
DELETE /projects
```

**Request Body:**
```json
{
  "id": "project-uuid"
}
```

**Response (200):**
```json
{
  "success": true
}
```

---

## Tasks Endpoints

### List Tasks

```
GET /tasks
GET /tasks?projectId=project-uuid
```

**Response (200):**
```json
{
  "tasks": [
    {
      "id": "uuid",
      "project_id": "uuid",
      "user_id": "uuid",
      "title": "Build API endpoint",
      "description": "Create POST /api/users endpoint",
      "priority": "high",
      "status": "in_progress",
      "category": "dev",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### Create Task

```
POST /tasks
```

**Request Body:**
```json
{
  "project_id": "project-uuid",
  "title": "Build authentication",
  "description": "Implement JWT auth",
  "priority": "high", // low, medium, high
  "category": "dev" // optional
}
```

**Response (201):**
```json
{
  "task": { /* task object */ }
}
```

---

### Update Task

```
PUT /tasks
```

**Request Body:**
```json
{
  "id": "task-uuid",
  "title": "Updated title",
  "description": "Updated description",
  "priority": "medium",
  "status": "done", // todo, in_progress, done
  "category": "dev"
}
```

**Response (200):**
```json
{
  "task": { /* updated task */ }
}
```

---

### Delete Task

```
DELETE /tasks
```

**Request Body:**
```json
{
  "id": "task-uuid"
}
```

**Response (200):**
```json
{
  "success": true
}
```

---

## Notes Endpoints

### List Notes

```
GET /notes
GET /notes?projectId=project-uuid
```

**Response (200):**
```json
{
  "notes": [
    {
      "id": "uuid",
      "project_id": "uuid",
      "user_id": "uuid",
      "title": "Design System Ideas",
      "content": "We should use...",
      "tags": ["design", "ui"],
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### Create Note

```
POST /notes
```

**Request Body:**
```json
{
  "project_id": "project-uuid",
  "title": "Meeting Notes",
  "content": "Discussed the following...",
  "tags": ["meeting", "important"] // optional
}
```

**Response (201):**
```json
{
  "note": { /* note object */ }
}
```

---

### Update Note

```
PUT /notes
```

**Request Body:**
```json
{
  "id": "note-uuid",
  "title": "Updated title",
  "content": "Updated content",
  "tags": ["updated", "tag"]
}
```

**Response (200):**
```json
{
  "note": { /* updated note */ }
}
```

---

### Delete Note

```
DELETE /notes
```

**Request Body:**
```json
{
  "id": "note-uuid"
}
```

**Response (200):**
```json
{
  "success": true
}
```

---

## AI Generation Endpoints

### Generate Content

```
POST /ai-generate
```

**Request Body:**
```json
{
  "project_id": "project-uuid",
  "prompt": "Create a beautiful landing page design",
  "type": "design", // code, design, content, image
  "model": "gpt-4" // optional, defaults to gpt-4
}
```

**Response (200):**
```json
{
  "generation": {
    "id": "uuid",
    "project_id": "project-uuid",
    "user_id": "uuid",
    "prompt": "Create a beautiful landing page design",
    "response": "Here's a suggested design...",
    "model": "gpt-4",
    "type": "design",
    "tokens_used": 250,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### Get Generation History

```
GET /ai-generate
GET /ai-generate?projectId=project-uuid
```

**Response (200):**
```json
{
  "generations": [
    {
      "id": "uuid",
      "project_id": "project-uuid",
      "user_id": "uuid",
      "prompt": "...",
      "response": "...",
      "model": "gpt-4",
      "type": "design",
      "tokens_used": 250,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

## Templates Endpoints

### List Templates

```
GET /templates
```

Returns user's private templates + all public templates

**Response (200):**
```json
{
  "templates": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "name": "Landing Page Template",
      "description": "Modern landing page template",
      "content": { /* JSON content */ },
      "category": "design",
      "is_public": true,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### Create Template

```
POST /templates
```

**Request Body:**
```json
{
  "name": "My Template",
  "description": "Template description",
  "content": {
    "sections": [],
    "colors": []
    // any JSON content
  },
  "category": "design",
  "is_public": false // optional
}
```

**Response (201):**
```json
{
  "template": { /* template object */ }
}
```

---

### Update Template

```
PUT /templates
```

**Request Body:**
```json
{
  "id": "template-uuid",
  "name": "Updated name",
  "description": "Updated description",
  "content": { /* updated content */ },
  "category": "design",
  "is_public": true
}
```

**Response (200):**
```json
{
  "template": { /* updated template */ }
}
```

---

### Delete Template

```
DELETE /templates
```

**Request Body:**
```json
{
  "id": "template-uuid"
}
```

**Response (200):**
```json
{
  "success": true
}
```

---

## Error Responses

### 400 - Bad Request

```json
{
  "error": "Project name is required"
}
```

### 401 - Unauthorized

```json
{
  "error": "Unauthorized"
}
```

### 500 - Server Error

```json
{
  "error": "Failed to generate content"
}
```

---

## Rate Limiting

- No explicit rate limiting implemented
- Monitor OpenAI API limits based on your plan
- Token usage tracked in `usage_stats` table

---

## Authentication Headers

All requests automatically include authentication via Supabase session cookies. No additional headers needed if the user is logged in.

For external API access (if implementing), use:
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

---

## Best Practices

1. **Validate Input**: Always validate request data before sending to API
2. **Handle Errors**: Implement error handling for all API calls
3. **Cache Results**: Use appropriate caching strategies for GET requests
4. **Monitor Usage**: Track AI token usage to avoid surprise costs
5. **Secure Credentials**: Never expose API keys in client-side code
6. **Rate Limiting**: Implement client-side rate limiting for AI generation
7. **Async Operations**: Use async/await for all API calls

---

## Example Usage

```typescript
// Create a project
const response = await fetch('/api/projects', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'My Project',
    description: 'Description'
  })
})

const data = await response.json()
const project = data.project

// Create a task
const taskResponse = await fetch('/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    project_id: project.id,
    title: 'Build feature',
    priority: 'high'
  })
})

// Generate AI content
const aiResponse = await fetch('/api/ai-generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    project_id: project.id,
    prompt: 'Write a blog post about AI',
    type: 'content'
  })
})
```
