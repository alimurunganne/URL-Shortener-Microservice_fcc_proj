# URL Shortener Microservice

## Overview
This is a Node.js Express application for a URL Shortener Microservice, originally a freeCodeCamp project. The application has been successfully set up to run in the Replit environment.

## Project Structure
- `index.js` - Main Express server file
- `package.json` - Node.js dependencies and scripts
- `views/index.html` - Frontend HTML interface
- `public/style.css` - CSS styling
- `sample.env` - Environment variable template

## Current State
- ✅ Application is fully functional and running on port 5000
- ✅ Express server configured for Replit environment (0.0.0.0 host binding)
- ✅ Workflow configured to run `npm start`
- ✅ Deployment settings configured for production (autoscale)
- ✅ All dependencies installed and working
- ✅ API endpoints tested and functional

## Architecture
- **Frontend**: Static HTML served by Express with basic CSS styling
- **Backend**: Express.js server with CORS enabled
- **Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 (required for Replit proxy)
- **Deployment**: Autoscale target for stateless web service

## API Endpoints
- `GET /` - Serves the main HTML interface
- `GET /api/hello` - Test API endpoint returning JSON greeting
- `POST /api/shorturl` - URL shortening endpoint (form target)

## Environment Setup
- Node.js with Express framework
- Dependencies: express, cors, body-parser, dotenv
- Default port: 5000 (can be overridden via PORT environment variable)

## Recent Changes (September 29, 2025)
- Imported from GitHub and configured for Replit
- Updated server binding from default to 0.0.0.0:5000
- Set up workflow for automatic server management
- Configured deployment settings for production publishing