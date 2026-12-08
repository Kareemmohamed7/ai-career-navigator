# AI Career Navigator

Arabic-first (RTL) career platform built with React and Vite: build a profile, pull skills out of a CV, get matched to jobs and internships, follow a learning plan and take skill tests. It runs on its own in the browser or against the [Express + SQLite API](https://github.com/Kareemmohamed7/ai-career-navigator-api).

![AI Career Navigator preview](docs/preview.png)

**Live:** https://ai-career-navigator-app.surge.sh

## What it does

- Profile and CV upload with skill extraction (pdf.js)
- Job and internship matches with a match score
- Career path, learning plan and skill tests
- Application tracking and a company dashboard

## Stack

`React 19` · `Vite` · `pdf.js` · `React Router` · `JavaScript`

## Run locally

```bash
npm install
npm run dev   # http://localhost:5173
npm run build
```

## بالعربي

- منصة إرشاد مهني عربية: بروفايل، سيرة ذاتية مع استخراج المهارات، وظائف بنسبة توافق، خطة تعلّم واختبارات مهارات.
- بدون `VITE_API_URL` المحرك بيشتغل في المتصفح والبيانات في localStorage.

## Notes

Standalone mode keeps everything in localStorage. Set `VITE_API_URL` in `.env` to run against the API instead.
