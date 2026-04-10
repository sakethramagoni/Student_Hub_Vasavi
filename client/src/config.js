// Uses Render server by default. Set REACT_APP_API_URL=http://localhost:5000 in .env to use local server
export const API_URL = process.env.REACT_APP_API_URL || "https://students-hub-server.onrender.com";
