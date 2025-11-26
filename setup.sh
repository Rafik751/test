#!/bin/bash

# Setup script for My Static Site
echo "🚀 Setting up My Static Site..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Copy environment file
if [ ! -f .env.local ]; then
    echo "📝 Creating environment file..."
    cp .env.example .env.local
    echo "⚠️  Please update .env.local with your actual values"
fi

# Run type check
echo "🔍 Running type check..."
npm run type-check

echo "✅ Setup complete!"
echo ""
echo "📖 Next steps:"
echo "1. Update the site content and metadata in src/app/layout.tsx"
echo "2. Customize the design in tailwind.config.js"
echo "3. Add your pages in src/app/"
echo "4. Run 'npm run dev' to start development server"
echo "5. Read DEPLOYMENT_GUIDE.md for deployment instructions"
echo ""
echo "🌐 Development server will be available at http://localhost:3000"