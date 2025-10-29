import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from '@/components';
import {
  AdminDashboard,
  AdminUsers,
  AdminSecrets,
  AdminAnalytics,
  AdminReports,
  AdminSettings
} from './sections';
import './Admin.css';

const Admin: React.FC = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/users" element={<AdminUsers />} />
        <Route path="/secrets" element={<AdminSecrets />} />
        <Route path="/analytics" element={<AdminAnalytics />} />
        <Route path="/reports" element={<AdminReports />} />
        <Route path="/settings" element={<AdminSettings />} />
      </Routes>
    </AdminLayout>
  );
};

export default Admin;