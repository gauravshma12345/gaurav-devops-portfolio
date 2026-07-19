# Gaurav Terminal Portfolio

Terminal-inspired Next.js portfolio recreated from the supplied visual reference and screenshots.

## Run locally
```bash
npm install
npm run dev
```

## Before publishing
Open `app/page.tsx` and replace:
- `YOUR_EMAIL`
- `YOUR_GITHUB_URL`
- `YOUR_LINKEDIN_URL`

Review skill statuses and experience claims so they exactly match your real experience.

## Production test
```bash
npm run build
npm start
```

## Push to GitHub
```bash
git init
git add .
git commit -m "Add terminal DevOps portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```


## Working contact form

The contact form sends all submissions to:

`info@gauravdev.online`

Create `.env.local` in the project root using `.env.example` as a template:

```env
SMTP_HOST=your-mail-server
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
SMTP_FROM=info@gauravdev.online
```

Never commit `.env.local` to GitHub. Add the same environment variables in your Vercel project settings before production deployment.

For port 465, normally use:
```env
SMTP_PORT=465
SMTP_SECURE=true
```
