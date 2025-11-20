# Client Guide: Healthtech Landing Page

## 📋 Project Overview

This is a modern, responsive landing page built with **Next.js 15**, **React 19**, and **Tailwind CSS**. The site includes:
- Home page with hero, services, how it works, FAQ, and contact sections
- Job listings page with current openings
- Application page for job applications
- Contact form with email functionality

---

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have installed:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** or **pnpm**

### Initial Setup

1. **Extract the project folder** to your desired location

2. **Open a terminal/command prompt** and navigate to the project folder:
   ```bash
   cd healthtech-landing
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and visit:
   ```
   http://localhost:3000
   ```

You should now see your website running locally! The page will automatically reload when you make changes to the code.

---

## ✏️ How to Edit Content

### Main Pages

#### **Home Page** (`src/app/page.tsx`)
This file imports and displays all the main sections. You can reorder or remove sections here.

#### **Job Listings Page** (`src/app/jobs/page.tsx`)
Edit job listings by modifying the `jobListings` array starting at line 5. Each job object contains:
- `jobId`: Unique identifier (e.g., "100001")
- `title`: Job title
- `location`: Job location
- `type`: Job type (e.g., "Travel Contract")
- `salary`: Salary range
- `description`: Job description
- `requirements`: Array of requirement strings
- `posted`: Posting date
- `openings`: Number of openings (optional)

#### **Application Page** (`src/app/application/page.tsx`)
This is the page users see when they click "Get started" or "Apply Now".

### Components (Sections)

All page sections are in the `src/components/` folder:

- **`Header.tsx`** - Navigation bar (logo, menu items, "Get started" button)
- **`Hero.tsx`** - Main hero section with title and CTA button
- **`ValueProps.tsx`** - Value propositions/features section
- **`HowItWorks.tsx`** - "How it works" section
- **`JobsSection.tsx`** - Job opportunities section on home page
- **`Pricing.tsx`** - Pricing section (if applicable)
- **`Testimonials.tsx`** - Customer testimonials
- **`FAQ.tsx`** - Frequently asked questions
- **`Contact.tsx`** - Contact form
- **`CTA.tsx`** - Call-to-action section
- **`Footer.tsx`** - Footer with company info and links

### Editing Text Content

Simply open any component file and edit the text directly. For example:

**To change the hero title:**
1. Open `src/components/Hero.tsx`
2. Find the line with the title text
3. Change it to your desired text
4. Save the file - the page will automatically update!

**To update navigation links:**
1. Open `src/components/Header.tsx`
2. Modify the `href` attributes in the navigation links
3. Update the link text as needed

### Editing Images

Images are stored in the `public/` folder:
- `logo.svg` - Company logo (used in header)
- `hero.png` - Hero section image
- Other SVG icons as needed

To replace an image:
1. Add your new image to the `public/` folder
2. Update the image path in the component (e.g., in `Hero.tsx` or `Header.tsx`)

### Styling

The project uses **Tailwind CSS** for styling. You can modify colors, spacing, and layout by changing the CSS classes in the component files.

**Main brand color:** `#017399` (used throughout the site)

To change the brand color, search for `#017399` or `bg-[#017399]` in the component files and replace with your color.

---

## 📧 Email Configuration (Contact Form)

The contact form requires email configuration to send messages. You have two options:

### Option 1: Use Your Own SMTP Server (Recommended for Production)

1. Create a `.env.local` file in the project root (same level as `package.json`)

2. Add your SMTP credentials:
   ```env
   SMTP_HOST=smtp.your-email-provider.com
   SMTP_PORT=587
   SMTP_USER=your-email@example.com
   SMTP_PASS=your-email-password
   CONTACT_TO_EMAIL=recipient@example.com
   ```

   **Common SMTP settings:**
   - **Gmail**: `smtp.gmail.com`, port `587`
   - **Outlook**: `smtp-mail.outlook.com`, port `587`
   - **SendGrid**: `smtp.sendgrid.net`, port `587`
   - **Mailgun**: `smtp.mailgun.org`, port `587`

3. **Important:** Never commit `.env.local` to version control (it's already in `.gitignore`)

### Option 2: Development Mode (No Configuration Needed)

If you don't set up SMTP, the contact form will use a test email service (Ethereal) that shows preview links in the console. This is fine for testing but not for production.

---

## 🚢 Deployment

### Option 1: Deploy to Vercel (Recommended - Easiest)

Vercel is the recommended platform for Next.js apps and offers free hosting:

1. **Create a Vercel account** at [vercel.com](https://vercel.com)

2. **Install Vercel CLI** (optional, but helpful):
   ```bash
   npm install -g vercel
   ```

3. **Deploy via Vercel Dashboard:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your project (connect GitHub/GitLab/Bitbucket, or drag & drop)
   - Vercel will automatically detect Next.js and configure it

4. **Add Environment Variables:**
   - In your Vercel project settings, go to "Environment Variables"
   - Add your SMTP credentials (same as `.env.local`)
   - Redeploy after adding variables

5. **Your site will be live!** Vercel provides a free domain (e.g., `your-project.vercel.app`)

### Option 2: Deploy to Other Platforms

#### **Netlify:**
1. Connect your Git repository or drag & drop the project
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables in Netlify settings

#### **Traditional Hosting (cPanel, etc.):**
1. Build the project: `npm run build`
2. Upload the entire project folder
3. Run `npm start` on your server
4. Configure a process manager (PM2) to keep it running

### Build for Production

Before deploying, test the production build locally:

```bash
npm run build
npm start
```

This creates an optimized production build and runs it on `http://localhost:3000`.

---

## 📁 Project Structure

```
healthtech-landing/
├── public/                 # Static files (images, icons)
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── page.tsx       # Home page
│   │   ├── jobs/         # Job listings page
│   │   ├── application/  # Application page
│   │   └── api/          # API routes (contact form)
│   └── components/       # React components (sections)
├── package.json          # Dependencies and scripts
├── next.config.ts        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

---

## 🛠️ Available Commands

- `npm run dev` - Start development server (with hot reload)
- `npm run build` - Create production build
- `npm start` - Run production server (after building)
- `npm run lint` - Check code for errors

---

## 📝 Important Notes

1. **Node Modules:** The `node_modules/` folder is large and shouldn't be uploaded to hosting. Run `npm install` on your server instead.

2. **Environment Variables:** Always keep `.env.local` secure and never share it publicly.

3. **Git:** If using version control, make sure `.env.local` and `node_modules/` are in `.gitignore` (they should be already).

4. **Updates:** To update dependencies, run `npm update` periodically.

---

## 🆘 Troubleshooting

### "Module not found" errors
- Run `npm install` to ensure all dependencies are installed

### Port 3000 already in use
- Next.js will automatically use the next available port (3001, 3002, etc.)
- Or change the port: `npm run dev -- -p 3001`

### Build errors
- Make sure you're using Node.js 18 or higher
- Delete `node_modules/` and `.next/` folders, then run `npm install` again

### Contact form not sending emails
- Check your SMTP credentials in `.env.local`
- For production, ensure environment variables are set in your hosting platform

---

## 📞 Need Help?

If you encounter issues:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review error messages in the terminal/console
3. Check that all environment variables are set correctly

---

## ✅ Quick Checklist Before Going Live

- [ ] Update all text content to match your brand
- [ ] Replace placeholder images with your own
- [ ] Configure SMTP email settings
- [ ] Test the contact form
- [ ] Test all navigation links
- [ ] Update job listings with real positions
- [ ] Test on mobile devices
- [ ] Set up custom domain (optional)
- [ ] Add Google Analytics (optional)

---

**Good luck with your project! 🎉**


