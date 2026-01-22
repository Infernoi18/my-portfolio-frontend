# Portfolio Frontend - Complete Setup Guide

This guide will help you set up the complete Next.js 15 frontend for your portfolio.

## 🚀 Quick Start

```bash
cd e:\Portfolio\my-portfolio-frontend
npm install
node setup-files.js
npm run dev
```

## 📦 Step-by-Step Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Run the Setup Script

The `setup-files.js` script will create all necessary source files:

```bash
node setup-files.js
```

This will create:
- ✅ Type definitions (src/types/api.ts)
- ✅ API client (src/lib/api.ts, src/lib/utils.ts)
- ✅ UI Components (Button, Card, Badge, Avatar)
- ✅ Layout Components (Header, Footer)
- ✅ All Pages (Home, Projects, Skills, Experience, Blog)
- ✅ Mock Data for development
- ✅ Global styles

### Step 3: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔧 Manual File Creation

If the setup script doesn't work, you can create files manually. All code is provided in the `/docs/` folder:

1. Copy `docs/types-api.txt` → `src/types/api.ts`
2. Copy `docs/lib-api.txt` → `src/lib/api.ts`
3. Copy `docs/lib-utils.txt` → `src/lib/utils.ts`
4. And so on...

## 📁 Project Structure

```
my-portfolio-frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Home page
│   │   ├── globals.css          # Global styles
│   │   └── (public)/            # Public routes
│   │       ├── projects/page.tsx
│   │       ├── skills/page.tsx
│   │       ├── experience/page.tsx
│   │       └── blog/page.tsx
│   ├── components/
│   │   ├── ui/                  # UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── avatar.tsx
│   │   │   └── index.ts
│   │   └── layout/              # Layout components
│   │       ├── header.tsx
│   │       ├── footer.tsx
│   │       └── index.ts
│   ├── lib/
│   │   ├── api.ts               # API client
│   │   └── utils.ts             # Utilities
│   ├── types/
│   │   └── api.ts               # TypeScript types
│   └── mocks/
│       └── data.ts              # Mock data
├── public/                       # Static files
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🌐 Connecting to Backend

By default, the app uses **mock data**. To connect to the real backend:

1. Start your backend server:
   ```bash
   cd path/to/backend
   npm run dev
   ```

2. In each page file (`src/app/page.tsx`, etc.), change:
   ```typescript
   const USE_MOCK_DATA = false;  // Change from true to false
   ```

3. Refresh your browser

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add environment variable: `NEXT_PUBLIC_API_URL=your-backend-url`
4. Deploy!

### Build Locally

```bash
npm run build
npm start
```

## 📝 Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production, use your deployed backend URL.

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme.

### Content

- Edit mock data in `src/mocks/data.ts`
- Or connect to your backend and it will fetch real data

### Components

All components are in `src/components/` and can be customized.

## 📚 Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 19** - UI library

## 🐛 Troubleshooting

### Port already in use

```bash
# Kill process on port 3000
npx kill-port 3000
npm run dev
```

### Module not found

```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors

Make sure all files are created correctly by running:
```bash
node setup-files.js
```

## 🔗 Backend Repository

This frontend connects to: https://github.com/harshit69x/Portfolio-backend

## 📄 License

MIT License - Feel free to use this for your portfolio!

## 👤 Author

Replace with your information:
- GitHub: [@yourusername](https://github.com/yourusername)
- Portfolio: https://yourportfolio.com

---

Need help? Check the documentation or create an issue on GitHub!
