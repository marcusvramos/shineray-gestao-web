import { Route, Routes, Navigate } from 'react-router-dom';
import Login from '@/pages/Login';
import ResetPassword from '@/pages/ResetPassword';
import Home from '@/pages/Home';
import Reviews from '@/pages/Reviews';
import Scheduling from '@/pages/Scheduling';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/home" element={<Home />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/scheduling" element={<Scheduling />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
