import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  MdDashboard, 
  MdPeople, 
  MdSecurity, 
  MdAnalytics, 
  MdReport, 
  MdSettings,
  MdMenu,
  MdClose
} from 'react-icons/md';
import './AdminLayout.css';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: MdDashboard },
    { path: '/admin/users', label: 'Users', icon: MdPeople },
    { path: '/admin/secrets', label: 'Secrets', icon: MdSecurity },
    { path: '/admin/analytics', label: 'Analytics', icon: MdAnalytics },
    { path: '/admin/reports', label: 'Reports', icon: MdReport },
    { path: '/admin/settings', label: 'Settings', icon: MdSettings },
  ];

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="admin-container">
      <button 
        className="admin-mobile-menu-btn"
        onClick={toggleSidebar}
      >
        {sidebarOpen ? <MdClose /> : <MdMenu />}
      </button>

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <h2>TACO ADMIN</h2>
        </div>
        
        <nav className="admin-nav">
          <ul className="admin-nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={item.path} className="admin-nav-item">
                  <Link 
                    to={item.path} 
                    className={`admin-nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="admin-nav-icon" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <main className="admin-main">
        <div className="admin-content">
          {children}
        </div>
      </main>

      {sidebarOpen && (
        <div 
          className="admin-mobile-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;