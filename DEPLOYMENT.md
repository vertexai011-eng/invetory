# NetStock ISP - Netlify Deployment Guide

This guide will help you deploy the NetStock ISP Inventory Management System to Netlify without any data loss.

## Prerequisites

1. A Netlify account (free at https://netlify.com)
2. Git repository (GitHub, GitLab, or Bitbucket)
3. Node.js installed locally (for local testing)

## Deployment Steps

### 1. Prepare Your Repository

1. Make sure all your code is committed to your Git repository
2. Ensure the following files are in your repository:
   - `package.json`
   - `vite.config.ts`
   - `netlify.toml`
   - `public/_redirects`
   - All source code in the `src` directory

### 2. Deploy to Netlify

#### Option A: Deploy via Netlify Dashboard (Recommended)

1. Go to https://app.netlify.com
2. Click "New site from Git"
3. Connect your Git provider (GitHub, GitLab, or Bitbucket)
4. Select your repository
5. Configure the deployment settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

#### Option B: Deploy via Netlify CLI

1. Install Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Deploy your site:
   ```bash
   netlify deploy --prod
   ```

### 3. Environment Variables

Since this application uses Supabase for backend services, you need to set the environment variables in Netlify:

1. Go to your site settings in Netlify
2. Navigate to "Environment variables"
3. Add the following variables:
   - `VITE_SUPABASE_URL` - Your Supabase project URL
   - `VITE_SUPABASE_PUBLISHABLE_KEY` - Your Supabase anon key
   - `VITE_SUPABASE_PROJECT_ID` - Your Supabase project ID
   - `VITE_ENCRYPTION_KEY` - Your encryption key (use a strong, unique key for production)

### 4. Domain Configuration (Optional)

1. In Netlify, go to "Domain management"
2. Add your custom domain
3. Follow the DNS configuration instructions provided by Netlify

## Data Safety Measures

This deployment ensures no data loss because:

1. **All data is stored in Supabase**: The application uses Supabase as its backend, so all product data, user information, and activity logs are stored in the Supabase database, not in the frontend application.

2. **Environment variables**: Sensitive configuration is stored as environment variables in Netlify, separate from your code.

3. **Static assets**: All frontend assets are built and served statically by Netlify.

4. **Client-side routing**: The `_redirects` file ensures all routes are properly handled by the React Router.

## Troubleshooting

### Common Issues

1. **Page not found errors**: Make sure the `_redirects` file is in your `public` directory and gets copied to the `dist` folder during build.

2. **Environment variables not working**: Ensure you've added all required environment variables in the Netlify dashboard.

3. **Build failures**: Check that all dependencies are correctly listed in `package.json`.

### Checking Build Status

You can monitor your build status in the Netlify dashboard under the "Deploys" section.

## Local Development

To run the application locally after deployment:

```bash
npm install
npm run dev
```

The application will be available at http://localhost:8080

## Updating Your Deployment

To update your deployed application:

1. Push your changes to your Git repository
2. Netlify will automatically trigger a new build
3. Monitor the build progress in your Netlify dashboard

## Support

If you encounter any issues during deployment, check the Netlify documentation or contact their support team.