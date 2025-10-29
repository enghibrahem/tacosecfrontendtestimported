import React from 'react';
import { MdPeople, MdSecurity, MdVisibility, MdReport, MdTrendingUp, MdWarning } from 'react-icons/md';

const AdminDashboard: React.FC = () => {
  const stats = {
    totalUsers: 1247,
    activeUsers: 892,
    totalSecrets: 3456,
    secretsToday: 23,
    totalViews: 15678,
    viewsToday: 156,
    pendingReports: 7,
    resolvedReports: 45
  };

  const recentActivity = [
    { id: 1, type: 'user_signup', user: 'john_doe', time: '2 minutes ago', description: 'New user registration' },
    { id: 2, type: 'secret_created', user: 'alice_smith', time: '5 minutes ago', description: 'Created new secret "API Keys"' },
    { id: 3, type: 'secret_shared', user: 'bob_wilson', time: '8 minutes ago', description: 'Shared secret with 3 users' },
    { id: 4, type: 'report_submitted', user: 'charlie_brown', time: '12 minutes ago', description: 'Reported inappropriate content' },
    { id: 5, type: 'secret_viewed', user: 'diana_prince', time: '15 minutes ago', description: 'Viewed shared secret' },
  ];

  const topUsers = [
    { username: 'crypto_master', secrets: 45, views: 1234, joinDate: '2023-01-15' },
    { username: 'secure_dev', secrets: 38, views: 987, joinDate: '2023-02-20' },
    { username: 'privacy_pro', secrets: 32, views: 876, joinDate: '2023-01-28' },
    { username: 'vault_keeper', secrets: 29, views: 765, joinDate: '2023-03-10' },
    { username: 'cipher_sage', secrets: 27, views: 654, joinDate: '2023-02-05' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_signup': return <MdPeople className="activity-icon user" />;
      case 'secret_created': return <MdSecurity className="activity-icon secret" />;
      case 'secret_shared': return <MdVisibility className="activity-icon share" />;
      case 'report_submitted': return <MdReport className="activity-icon report" />;
      case 'secret_viewed': return <MdTrendingUp className="activity-icon view" />;
      default: return <MdWarning className="activity-icon default" />;
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome to the TACO Admin Panel. Here's your system overview.</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <MdPeople className="stat-icon" />
          <span className="admin-stat-number">{stats.totalUsers.toLocaleString()}</span>
          <span className="admin-stat-label">Total Users</span>
          <div className="stat-change positive">+{stats.activeUsers} Active</div>
        </div>

        <div className="admin-stat-card">
          <MdSecurity className="stat-icon" />
          <span className="admin-stat-number">{stats.totalSecrets.toLocaleString()}</span>
          <span className="admin-stat-label">Total Secrets</span>
          <div className="stat-change positive">+{stats.secretsToday} Today</div>
        </div>

        <div className="admin-stat-card">
          <MdVisibility className="stat-icon" />
          <span className="admin-stat-number">{stats.totalViews.toLocaleString()}</span>
          <span className="admin-stat-label">Total Views</span>
          <div className="stat-change positive">+{stats.viewsToday} Today</div>
        </div>

        <div className="admin-stat-card">
          <MdReport className="stat-icon" />
          <span className="admin-stat-number">{stats.pendingReports}</span>
          <span className="admin-stat-label">Pending Reports</span>
          <div className="stat-change neutral">{stats.resolvedReports} Resolved</div>
        </div>
      </div>

      <div className="dashboard-content-grid">
        <div className="admin-card">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                {getActivityIcon(activity.type)}
                <div className="activity-details">
                  <div className="activity-description">{activity.description}</div>
                  <div className="activity-meta">
                    <span className="activity-user">@{activity.user}</span>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card">
          <h2>Top Users</h2>
          <div className="top-users-list">
            {topUsers.map((user, index) => (
              <div key={user.username} className="top-user-item">
                <div className="user-rank">#{index + 1}</div>
                <div className="user-info">
                  <div className="user-name">@{user.username}</div>
                  <div className="user-stats">
                    {user.secrets} secrets • {user.views} views
                  </div>
                  <div className="user-join-date">Joined {user.joinDate}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-card">
        <h2>Quick Actions</h2>
        <div className="quick-actions-grid">
          <button className="admin-btn admin-btn-primary">
            <MdPeople />
            View All Users
          </button>
          <button className="admin-btn admin-btn-primary">
            <MdSecurity />
            Manage Secrets
          </button>
          <button className="admin-btn admin-btn-primary">
            <MdReport />
            Review Reports
          </button>
          <button className="admin-btn admin-btn-primary">
            <MdTrendingUp />
            View Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;