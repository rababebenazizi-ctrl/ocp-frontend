# Deployment Guide - OCP Smart Hub

This guide covers deploying the OCP Smart Hub application to production.

## Prerequisites

- Supabase project (already configured)
- Railway account (for FastAPI backend)
- Vercel/Netlify account (for frontend hosting)
- n8n instance (for webhook processing)

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Build the project**
```bash
npm run build
```

3. **Deploy to Vercel**
```bash
vercel --prod
```

4. **Set Environment Variables in Vercel Dashboard**
   - Go to Settings > Environment Variables
   - Add:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`

### Option 2: Netlify

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build and Deploy**
```bash
npm run build
netlify deploy --prod --dir=dist
```

3. **Configure Environment Variables**
   - Go to Site Settings > Environment Variables
   - Add the same variables as above

## Backend Deployment (FastAPI on Railway)

### 1. Create FastAPI Backend

Create a `main.py` file for your FastAPI backend:

```python
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure this with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DocumentUploadRequest(BaseModel):
    user_id: str
    files: list[str]

class ChatRequest(BaseModel):
    message: str
    conversation_id: str
    attachments: list[dict] = []

@app.post("/api/docs-uploader")
async def upload_documents(request: DocumentUploadRequest):
    """Process uploaded documents"""
    # Implement your document processing logic
    # Trigger n8n webhook for processing
    return {"status": "success", "message": "Documents queued for processing"}

@app.post("/api/assistant")
async def chat_assistant(request: ChatRequest):
    """Handle assistant chat requests"""
    # Implement AI assistant logic
    # Call OpenAI API or your custom model
    return {
        "response": "This is a sample response from the assistant. Implement your AI logic here."
    }

@app.post("/api/smart-solution")
async def smart_solution(request: ChatRequest):
    """Handle smart solution generation"""
    # Implement solution generation logic
    return {
        "response": "This is a sample solution. Implement your solution generation logic here."
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
```

### 2. Create requirements.txt

```txt
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0
python-multipart==0.0.6
requests==2.31.0
openai==1.3.0
```

### 3. Deploy to Railway

1. **Create Railway Account**: Go to https://railway.app

2. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

3. **Login to Railway**
```bash
railway login
```

4. **Initialize Project**
```bash
railway init
```

5. **Deploy**
```bash
railway up
```

6. **Set Environment Variables**
```bash
railway variables set OPENAI_API_KEY=your_key
railway variables set DATABASE_URL=your_supabase_url
```

7. **Get Deployment URL**
```bash
railway domain
```

8. **Update Frontend Environment Variables**
   - Add `VITE_FASTAPI_URL=https://your-railway-url.railway.app`

## n8n Webhook Configuration

### 1. Document Processing Workflow

Create an n8n workflow:

1. **Webhook Trigger**
   - Method: POST
   - Path: /docs-uploader
   - Authentication: None (or configure as needed)

2. **Process Documents**
   - Extract text from PDFs
   - Index documents
   - Store embeddings
   - Update Supabase

3. **Response**
   - Return success/error status

### 2. AI Assistant Workflow

1. **Webhook Trigger**
   - Method: POST
   - Path: /assistant

2. **Retrieve Context**
   - Query relevant documents from Supabase
   - Build context for AI

3. **OpenAI Node**
   - Send context + user message
   - Get AI response

4. **Store Response**
   - Save to Supabase chat_messages

5. **Return Response**

## Supabase Configuration

### Storage Policies

#### Avatars Bucket

```sql
-- Allow users to upload their own avatar
CREATE POLICY "Users can upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to update their own avatar
CREATE POLICY "Users can update own avatar"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow public access to avatars
CREATE POLICY "Avatars are publicly accessible"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'avatars');
```

#### Documents Bucket

```sql
-- Allow users to upload documents
CREATE POLICY "Users can upload documents"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Users can only access their own documents
CREATE POLICY "Users can access own documents"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
```

#### Attachments Bucket

```sql
-- Similar policies as documents bucket
CREATE POLICY "Users can upload attachments"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'attachments' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can access own attachments"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'attachments' AND auth.uid()::text = (storage.foldername(name))[1]);
```

## Environment Variables Summary

### Frontend (.env)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_FASTAPI_URL=https://your-backend.railway.app
```

### Backend (Railway)
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
OPENAI_API_KEY=your-openai-key
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook
DATABASE_URL=postgresql://user:pass@host:port/db
```

## Post-Deployment Checklist

- [ ] Frontend accessible and loads correctly
- [ ] Login/Register functionality works
- [ ] Google OAuth configured (if using)
- [ ] Document upload works
- [ ] Chat services connect to backend
- [ ] Backend API endpoints respond
- [ ] Supabase RLS policies tested
- [ ] Storage buckets accessible
- [ ] n8n webhooks receiving data
- [ ] Error logging configured
- [ ] Performance monitoring setup

## Monitoring

### Frontend Monitoring
- Use Vercel Analytics or similar
- Track page load times
- Monitor error rates

### Backend Monitoring
- Railway provides built-in metrics
- Set up logging
- Configure alerts for errors

### Database Monitoring
- Use Supabase Dashboard
- Monitor query performance
- Check storage usage

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Verify FastAPI CORS configuration
   - Check allowed origins

2. **Authentication Issues**
   - Verify Supabase environment variables
   - Check RLS policies

3. **Upload Failures**
   - Verify storage bucket policies
   - Check file size limits

4. **API Connection Errors**
   - Verify backend URL in frontend env
   - Check Railway deployment status

## Scaling Considerations

- **Database**: Upgrade Supabase plan as needed
- **Storage**: Monitor storage usage
- **Backend**: Scale Railway instances
- **CDN**: Use Vercel Edge Network for global distribution

## Security Recommendations

1. Use HTTPS everywhere
2. Rotate API keys regularly
3. Implement rate limiting on backend
4. Enable 2FA for admin accounts
5. Regular security audits
6. Monitor for suspicious activity

## Support

For deployment assistance, contact the DevOps team or refer to:
- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- Supabase Docs: https://supabase.com/docs
