export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          My Portfolio
        </h1>
        
        <p className="text-xl text-gray-600">
          A modern Next.js 15 portfolio frontend
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <FeatureCard 
            title="Next.js 15" 
            description="Built with the latest Next.js features including App Router"
          />
          <FeatureCard 
            title="TypeScript" 
            description="Fully typed for better development experience"
          />
          <FeatureCard 
            title="Tailwind CSS" 
            description="Modern, responsive design with utility-first CSS"
          />
          <FeatureCard 
            title="API Ready" 
            description="Connect to your backend API or use mock data"
          />
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">🚀 Quick Start</h2>
          <div className="bg-gray-900 text-green-400 p-6 rounded-lg text-left font-mono text-sm">
            <p>$ npm install</p>
            <p>$ npm run dev</p>
          </div>
          <p className="text-sm text-gray-500">
            See SETUP.md for complete installation instructions
          </p>
        </div>

        <div className="mt-12 space-x-4">
          <a
            href="https://github.com/YOUR_USERNAME/my-portfolio-frontend"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
          </a>
          <a
            href="/SETUP.md"
            className="inline-block bg-gray-200 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Setup Guide
          </a>
        </div>

        <footer className="mt-16 text-sm text-gray-500">
          <p>Built with ❤️ using Next.js, TypeScript, and Tailwind CSS</p>
          <p className="mt-2">
            Backend by{' '}
            <a 
              href="https://github.com/harshit69x/Portfolio-backend" 
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              harshit69x
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
