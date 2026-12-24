Cutout — React + Vite

A React background-removal application powered by the Remove.bg API. It features drag-and-drop uploads, an interactive before/after comparison slider, custom background color swatches, and downloadable PNG exports.

Architecture & Project Structure

The application is organized around a custom state hook and modular UI components:
• src/hooks/useBackgroundRemoval.js — Manages upload, preview, API processing, and result states.
• src/components/UploadPanel.jsx — Handles drag-and-drop, file browsing, and clipboard paste uploads.
• src/components/PreviewPanel.jsx — Displays image previews alongside loading and error states.
• src/components/ResultPanel.jsx — Combines the comparison slider, background swatches, and PNG export logic.
• src/components/CompareSlider.jsx — Interactive draggable before/after image comparison slider.
• src/components/BackgroundSwatches.jsx — Supports transparent, solid, and custom background fills.
• src/components/Topbar.jsx & Toast.jsx — Navigation header and status notifications.

Local Setup

1. Install dependencies and create your environment file:bash
npm install
cp .env.example .env
Use code with caution.
2. Add your Remove.bg API key to .env:env
VITE_REMOVEBG_API_KEY=your_key_here
Use code with caution.
3. Start the development server:bash
npm run dev
Use code with caution.
Open the local URL printed in your terminal (typically http://localhost:5173).

Security Note for Production Deployments

VITE_* variables are embedded directly into the client-side JavaScript bundle during Vite builds, making the key visible in browser developer tools.
For production deployments, route requests through a lightweight backend proxy (such as a Vercel serverless function, Cloudflare Worker, or Node/Express server) that keeps the API key in server-side environment variables and forwards image requests to api.remove.bg.

Production Build

bash
npm run build
npm run preview
Use code with caution.

License

This project is open source under the MIT License.