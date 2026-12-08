# AI Career Navigator — الواجهة

واجهة عربية RTL (React + Vite) لمنصة إرشاد مهني: بروفايل، سيرة ذاتية مع استخراج المهارات، وظائف وتدريبات بنسبة توافق، مسار مهني وخطة تعلم، اختبارات مهارات، ولوحة شركة.

## التشغيل

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # يبني في dist/
```

## وضعان للتشغيل

- **مستقل (الافتراضي)**: بدون `VITE_API_URL`، المحرك (`src/engine.js`) بيشتغل داخل المتصفح والبيانات في `localStorage`. كل الحسابات محسوبة فعليًا، لكنها محفوظة على نفس المتصفح فقط.
- **متصل**: حط عنوان الـ API في `.env`:
  ```
  VITE_API_URL=https://your-api.example.com
  ```
  وبعدها البيانات تتحفظ على السيرفر.

## الصفحات

`/` الرئيسية · `/signup` و `/login` · `/dashboard` · `/profile` · `/cv` · `/jobs` · `/jobs/:id` · `/applications` · `/career-path` · `/skills` · `/test` · `/company`

كل شاشة ليها route مستقل، والقائمة الجانبية بتتحول لـ ☰ تحت 786px.

## النشر على Surge

```bash
npm run build
cp dist/index.html dist/200.html   # fallback لمسارات React Router
npx surge ./dist your-domain.surge.sh
```
