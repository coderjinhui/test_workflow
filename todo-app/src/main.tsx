import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { setupMockApi } from './api/mockApi';
import './index.css';
import App from './App.tsx';

// 初始化 Mock API（开发环境）
setupMockApi();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
