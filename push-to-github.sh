#!/bin/bash

# Script to push to GitHub
# Usage: ./push-to-github.sh <github-repo-url>
# Example: ./push-to-github.sh https://github.com/nmatunog/mastering-sales-objections.git

if [ -z "$1" ]; then
    echo "Usage: ./push-to-github.sh <github-repo-url>"
    echo "Example: ./push-to-github.sh https://github.com/nmatunog/mastering-sales-objections.git"
    exit 1
fi

REPO_URL=$1

# Add remote if it doesn't exist
if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "$REPO_URL"
else
    git remote add origin "$REPO_URL"
fi

# Push to GitHub
git branch -M main
git push -u origin main

echo "Successfully pushed to GitHub!"

