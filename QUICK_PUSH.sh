#!/bin/bash
# Quick script to push to GitHub
# Replace YOUR_REPO_URL with your actual GitHub repository URL

REPO_URL="${1:-https://github.com/nmatunog/mastering-sales-objections.git}"

echo "Setting remote origin to: $REPO_URL"
git remote set-url origin "$REPO_URL" 2>/dev/null || git remote add origin "$REPO_URL"

echo "Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo "✅ Successfully pushed to GitHub!"
else
    echo "❌ Push failed. Make sure:"
    echo "   1. The repository exists on GitHub"
    echo "   2. You have permission to push"
    echo "   3. You're authenticated with GitHub"
fi
