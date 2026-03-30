# 🚀 Deployment Guide

## GitHub Deployment

1. **Create Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Agent Showcase demos"
   git branch -M main
   git remote add origin https://github.com/your-username/agent-showcase.git
   git push -u origin main
   ```

2. **Vercel Deployment**
   - Connect your GitHub repository to Vercel
   - Set root directory to `agent-showcase/codex-playground`
   - Deploy automatically on push

## Manual Deployment

### Codex Playground
```bash
cd agent-showcase/codex-playground
npm install
npm run build
npm run preview
```

### Vercel CLI
```bash
npm install -g vercel
cd agent-showcase/codex-playground
vercel --prod
```

## Environment Variables

No environment variables needed for this demo.

## Features Deployed

- ✅ Live coding playground
- ✅ Multiple language support
- ✅ Real-time code execution simulation
- ✅ Mobile-responsive design
- ✅ GitHub integration ready
- ✅ Vercel deployment configured