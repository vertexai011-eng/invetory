// Script to prepare and deploy to Netlify
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('Preparing NetStock ISP for Netlify deployment...');

try {
  // 1. Run the build process
  console.log('Building the application...');
  execSync('npm run build', { stdio: 'inherit' });
  
  // 2. Copy redirects file
  console.log('Copying redirects file...');
  const redirectsSource = path.join(process.cwd(), 'public', '_redirects');
  const distDir = path.join(process.cwd(), 'dist');
  const redirectsDest = path.join(distDir, '_redirects');
  
  if (fs.existsSync(redirectsSource)) {
    fs.copyFileSync(redirectsSource, redirectsDest);
    console.log('_redirects file copied successfully');
  } else {
    console.log('Warning: _redirects file not found in public directory');
  }
  
  // 3. Verify dist directory exists
  if (!fs.existsSync(distDir)) {
    throw new Error('Dist directory not found. Build may have failed.');
  }
  
  console.log('\n✅ Build completed successfully!');
  console.log('\nTo deploy to Netlify:');
  console.log('1. Commit all changes to your Git repository');
  console.log('2. Push to your remote repository');
  console.log('3. Connect your repository to Netlify');
  console.log('4. Set the build command to: npm run build');
  console.log('5. Set the publish directory to: dist');
  console.log('6. Add your environment variables in Netlify dashboard');
  console.log('7. Deploy!');
  
  console.log('\n📝 Important: Make sure to set the following environment variables in Netlify:');
  console.log('   - VITE_SUPABASE_URL');
  console.log('   - VITE_SUPABASE_PUBLISHABLE_KEY');
  console.log('   - VITE_SUPABASE_PROJECT_ID');
  console.log('   - VITE_ENCRYPTION_KEY');
  
} catch (error) {
  console.error('❌ Deployment preparation failed:', error.message);
  process.exit(1);
}