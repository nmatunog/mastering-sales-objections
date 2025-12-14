# Mastering Sales Objections

An interactive React application for learning and mastering the 9 common sales objections, based on the teachings of Brian Tracy.

## Features

- **Interactive Learning Mode**: Browse through 9 different types of sales objections with strategies and tips
- **Quiz Mode**: Test your knowledge with interactive quiz questions
- **Modern UI**: Built with React, Vite, and Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React Icons

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

This project is configured for Netlify deployment. Simply connect your GitHub repository to Netlify, and it will automatically:

- Build command: `npm run build`
- Publish directory: `dist`

The `netlify.toml` file contains all necessary configuration.

## Project Structure

```
├── src/
│   ├── App.jsx          # Main React component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── netlify.toml         # Netlify deployment config
```

