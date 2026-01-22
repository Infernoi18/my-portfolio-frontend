# My Portfolio Frontend

A modern, Next.js 15 portfolio frontend built with TypeScript and Tailwind CSS.

## 🚀 Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Server Components** for optimal performance
- **Type-safe API integration** with backend
- **Mock data** for offline development
- **Responsive design** mobile-first approach
- **SEO optimized** with proper meta tags

## 📁 Project Structure

```
my-portfolio-frontend/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── (public)/        # Public routes
│   │       ├── projects/    # Projects page
│   │       ├── skills/      # Skills page
│   │       ├── experience/  # Experience page
│   │       └── blog/        # Blog page
│   ├── components/
│   │   ├── ui/             # Reusable UI components
│   │   └── layout/         # Layout components
│   ├── lib/
│   │   ├── api.ts          # API client
│   │   └── utils.ts        # Utility functions
│   ├── types/
│   │   └── api.ts          # TypeScript interfaces
│   └── mocks/
│       └── data.ts         # Mock data for development
├── public/                  # Static assets
└── README.md

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/my-portfolio-frontend.git
cd my-portfolio-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: http://localhost:5000/api)

### Mock Data

The app uses mock data by default. To connect to the real backend:

1. Start your backend server
2. In each page file, change `USE_MOCK_DATA = false`
3. Refresh the browser

## 📦 Building for Production

```bash
npm run build
npm start
```

## 🔗 Backend Repository

This frontend connects to the Portfolio Backend API:
- Backend Repo: https://github.com/harshit69x/Portfolio-backend

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Your Name
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Backend API by [harshit69x](https://github.com/harshit69x)
- Built with Next.js and Tailwind CSS
# my-portfolio-frontend
