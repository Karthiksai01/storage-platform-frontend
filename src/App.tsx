import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Folders from './pages/Folders';
import FolderView from './pages/FolderView';
import PublicView from './pages/PublicView';
import useAuth from './hooks/useAuth';

export default function App() {
  const { token } = useAuth();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/public/:shareId" element={<PublicView />} />
        <Route path="/" element={token ? <Dashboard/> : <Navigate to="/login" />} />
        <Route path="/folders" element={token ? <Folders /> : <Navigate to="/login" />} />
        <Route path="/folders/:id" element={token ? <FolderView /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
