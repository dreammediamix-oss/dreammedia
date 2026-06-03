# DreamMedia

DreamMedia is a premium short film discovery and production platform built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Prisma, PostgreSQL, Nodemailer, and a secure admin workflow.

## Features

- Cinematic public website with premium motion and glassmorphism styling
- Script submission portal with PDF and optional moodboard upload
- PostgreSQL + Prisma data layer for users, admins, submissions, review notes, and productions
- Confirmation email workflow with Nodemailer
- Secure admin login with JWT cookie session
- Admin dashboard for reviewing, updating, and downloading submissions
- SEO-ready metadata, Open Graph, sitemap, and robots configuration

## Project Structure

```text
dreammedia/
├── app/
├── components/
├── public/
├── styles/
├── prisma/
├── lib/
├── hooks/
├── types/
├── api/
├── uploads/
├── dashboard/
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
├── .env.example
└── README.md
```

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Copy environment variables

```bash
cp .env.example .env
```

3. Update `.env` with your PostgreSQL, JWT, admin, and SMTP credentials.

4. Run Prisma migration

```bash
npx prisma migrate dev --name init
```

5. Seed the admin user and production slate

```bash
npm run db:seed
```

6. Start the development server

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Default Admin Access

The seed script uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env`.

## Upload Handling

- Files are stored locally in `uploads/scripts` and `uploads/moodboards`
- Script download endpoints are protected behind admin authentication
- Replace local storage with S3 or another object store later if you need cloud deployment persistence

## Production Notes

- Set a strong `JWT_SECRET` before deploying
- Configure real SMTP credentials for email delivery
- For production hosting, ensure the `uploads/` directory is writable
- Add your own local hero video as `public/videos/hero-reel.mp4` if you want to replace the remote cinematic source
