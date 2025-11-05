#!/bin/bash

echo "================================================"
echo "Alhambra Bank & Trust Digital Onboarding System"
echo "Quick Start Installation Script"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null
then
    echo "⚠️  pnpm is not installed. Installing pnpm..."
    npm install -g pnpm
fi

echo "✅ pnpm version: $(pnpm --version)"
echo ""

# Extract the ZIP file if it exists
if [ -f "alhambra-digital-onboarding.zip" ]; then
    echo "📦 Extracting alhambra-digital-onboarding.zip..."
    unzip -q alhambra-digital-onboarding.zip
    echo "✅ Extraction complete"
else
    echo "❌ alhambra-digital-onboarding.zip not found in current directory"
    exit 1
fi

# Navigate to the project directory
cd alhambra-onboarding || exit

echo ""
echo "📥 Installing dependencies..."
pnpm install

echo ""
echo "================================================"
echo "✅ Installation Complete!"
echo "================================================"
echo ""
echo "To start the development server, run:"
echo "  cd alhambra-onboarding"
echo "  pnpm run dev"
echo ""
echo "The application will be available at:"
echo "  http://localhost:5173"
echo ""
echo "================================================"
