# Quick Start Guide

## 🚀 Get Running in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Visit: **http://localhost:3000**

---

## 📝 Common Tasks

### Edit Job Listings
Open: `src/app/jobs/page.tsx` and edit the `jobListings` array

### Change Hero Text
Open: `src/components/Hero.tsx` and edit the title/description

### Update Navigation
Open: `src/components/Header.tsx` and modify the links

### Configure Email (Contact Form)
Create `.env.local` file:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_TO_EMAIL=recipient@example.com
```

### Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your project
3. Add environment variables
4. Deploy!

---

**For detailed instructions, see [CLIENT_GUIDE.md](./CLIENT_GUIDE.md)**


