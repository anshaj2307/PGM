const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Starting performance optimization...');

// Clear Next.js cache
console.log('🧹 Clearing Next.js cache...');
try {
  if (fs.existsSync('.next')) {
    fs.rmSync('.next', { recursive: true, force: true });
    console.log('✅ Cleared .next directory');
  }
} catch (error) {
  console.log('⚠️  Could not clear .next directory:', error.message);
}

// Clear node_modules cache
console.log('🧹 Clearing node_modules cache...');
try {
  if (fs.existsSync('node_modules/.cache')) {
    fs.rmSync('node_modules/.cache', { recursive: true, force: true });
    console.log('✅ Cleared node_modules cache');
  }
} catch (error) {
  console.log('⚠️  Could not clear node_modules cache:', error.message);
}

// Clear npm cache
console.log('🧹 Clearing npm cache...');
try {
  execSync('npm cache clean --force', { stdio: 'inherit' });
  console.log('✅ Cleared npm cache');
} catch (error) {
  console.log('⚠️  Could not clear npm cache:', error.message);
}

// Analyze bundle size
console.log('📊 Analyzing bundle size...');
try {
  execSync('npm run analyze', { stdio: 'inherit' });
} catch (error) {
  console.log('⚠️  Bundle analysis not available');
}

console.log('✨ Performance optimization complete!');
console.log('💡 Tips for better performance:');
console.log('   - Use dynamic imports for heavy components');
console.log('   - Implement code splitting');
console.log('   - Optimize images and assets');
console.log('   - Use React.memo for expensive components');
console.log('   - Consider server-side rendering for static content');

