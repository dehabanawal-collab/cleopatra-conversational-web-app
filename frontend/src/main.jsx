
/**
 * @fileoverview Entry point of the Cleopatra React application.
 * Imports the main App component and renders it inside the root HTML element.
 * @module frontend/main
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Create the React root and render the main application.
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
