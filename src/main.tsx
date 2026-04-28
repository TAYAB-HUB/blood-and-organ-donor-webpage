// App is rendered purely via index.html with vanilla HTML/CSS/JS
// This file exists only to satisfy Vite's build requirement
import React from 'react';
import ReactDOM from 'react-dom/client';

const root = document.getElementById('root');
if (root) {
  ReactDOM.createRoot(root).render(React.createElement('span'));
}
