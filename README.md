# OMDb Movie Explorer (Nuxt 4)

This project is a high-performance movie discovery application built to demonstrate modern full-stack development patterns in a  reactive web architectures.

## Why This Project?

*   **Modern Architecture**: Implements the **Nuxt 4 /app directory structure** for better logic encapsulation.
*   **State Management**: Showcases two distinct patterns—**Pinia** for centralized, complex store logic (Genre Search) and **Nuxt useState** for lightweight, page-specific persistence (Year Search).
*   **Data Integrity**: Utilizes server-side API routes to handle data fetching and sanitization before it reaches the frontend.
*   **Developer Experience**: Built with a focus on clean, automated workflows.

## Setup & API Configuration

### 1. Get your OMDb API Key
To run this project locally, you will need a free API key from the Open Movie Database:
1.  Go to OMDbAPI.com (https://www.omdbapi.com/apikey.aspx).
2.  Select the FREE tier (1,000 daily requests).
3.  Enter your email and "Portfolio Project" as the use case.
4.  Verify the key via the link sent to your email.

### 2. Environment Variables
Create a .env file in the root directory (this file is ignored by Git for security).
Inside that file, add: OMDB_API_KEY=your_key_here

### 3. Installation
To get the project running on your local machine:
1. Run: npm install
2. Run: npm run dev

## Technical Stack
*   **Framework**: Nuxt 4 (Vue.js 3)
*   **State**: Pinia & Nuxt useState
*   **Styling**: Custom CSS with a focus on responsive, accessible data tables
*   **Tools**: Git Bash, VS Code (Volar/Vue - Official)

---
*Maintained by William S Bishop*
