const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Portfolio Frontend...\n');

// Create directory structure
const dirs = [
  'src/types',
  'src/lib',
  'src/components/ui',
  'src/components/layout',
  'src/app/(public)/projects',
  'src/app/(public)/skills',
  'src/app/(public)/experience',
  'src/app/(public)/blog',
  'src/mocks',
  'public',
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created ${dir}`);
  }
});

console.log('\n📝 Please run the full setup by copying files from the worktree:');
console.log('   Or download the complete source code from the repository.\n');
console.log('✨ Directory structure created successfully!');
console.log('\n📚 Next steps:');
console.log('1. Copy source files from the original frontend folder');
console.log('2. Or download from: https://github.com/YOUR_USERNAME/my-portfolio-frontend');
console.log('3. Run: npm run dev\n');
