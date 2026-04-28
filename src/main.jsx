import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// React 入口文件：把 App 组件渲染到 index.html 中的 #root 容器
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
