import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App.jsx';        // ⬅️ صفحه اصلی
import LoginPage from './pages/LoginPage.jsx'; // ⬅️ صفحه ورود
import Home from './pages/Home.jsx';

const theme = createTheme({
  direction: 'rtl', // راست‌چین کردن کل پروژه
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div dir="rtl">
          <Routes>
            <Route path="/" element={<App />} />          {/* ⬅️ اول این صفحه لود میشه */}
            <Route path="/login" element={<LoginPage />} /> {/* ⬅️ دکمه ورود می‌فرسته اینجا */}
            <Route path="/Home" element={<Home />}/>
          </Routes>
        </div>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
