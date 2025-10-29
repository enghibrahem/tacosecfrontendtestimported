import React, { useState } from 'react';
import { MdSearch, MdEdit, MdDelete, MdBlock, MdCheckCircle, MdWarning } from 'react-icons/md';

interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  telegramId: string;
  joinDate: string;
  lastActive: string;
  status: 'active' | 'inactive' | 'banned';
  secretsCount: number;
  viewsCount: number;
  reportsCount: number;
}

const AdminUsers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'banned'>('all');

  const users: User[] = [
    {
      id: '1',
      username: 'crypto_master',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      telegramId: '123456789',
      joinDate: '2023-01-15',
      lastActive: '2024-01-15 14:30',
      status: 'active',
      secretsCount: 45,
      viewsCount: 1234,
      reportsCount: 0
    },
    {
      id: '2',
      username: 'secure_dev',
      firstName: 'Alice',
      lastName: 'Smith',
      email: 'alice.smith@example.com',
      telegramId: '987654321',
      joinDate: '2023-02-20',
      lastActive: '2024-01-15 12:15',
      status: 'active',
      secretsCount: 38,
      viewsCount: 987,
      reportsCount: 1
    },
    {
      id: '3',
      username: 'privacy_pro',
      firstName: 'Bob',
      lastName: 'Wilson',
      email: 'bob.wilson@example.com',
      telegramId: '456789123',
      joinDate: '2023-01-28',
      lastActive: '2024-01-14 18:45',
      status: 'inactive',
      secretsCount: 32,
      viewsCount: 876,
      reportsCount: 0
    },
    {
      id: '4',
      username: 'vault_keeper',
      firstName: 'Charlie',
      lastName: 'Brown',
      email: 'charlie.brown@example.com',
      telegramId: '789123456',
      joinDate: '2023-03-10',
      lastActive: '2024-01-13 09:20',
      status: 'banned',
      secretsCount: 29,
      viewsCount: 765,
      reportsCount: 3
    },
    {
      id: '5',
      username: 'cipher_sage',
      firstName: 'Diana',
      lastName: 'Prince',
      email: 'diana.prince@example.com',
      telegramId: '321654987',
      joinDate: '2023-02-05',
      lastActive: '2024-01-15 16:10',
      status: 'active',
      secretsCount: 27,
      viewsCount: 654,
      reportsCount: 0
    },
    {
      id: '6',
      username: 'data_guardian',
      firstName: 'Eve',
      lastName: 'Johnson',
      email: 'eve.johnson@example.com',
      telegramId: '654987321',
      joinDate: '2023-04-12',
      lastActive: '2024-01-15 11:30',
      status: 'active',
      secretsCount: 23,
      viewsCount: 543,
      reportsCount: 0
    }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="admin-badge admin-badge-success">Active</span>;
      case 'inactive':
        return <span className="admin-badge admin-badge-warning">Inactive</span>;
      case 'banned':
        return <span className="admin-badge admin-badge-danger">Banned</span>;
      default:
        return <span className="admin-badge admin-badge-info">Unknown</span>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <MdCheckCircle className="status-icon active" />;
      case 'inactive':
        return <MdWarning className="status-icon inactive" />;
      case 'banned':
        return <MdBlock className="status-icon banned" />;
      default:
        return <MdWarning className="status-icon default" />;
    }
  };

  const handleUserAction = (action: string, userId: string) => {
    console.log(`${action} user ${userId}`);
  };

  return (
    <div className="admin-users">
      <div className="admin-header">
        <h1>User Management</h1>
        <p>Manage and monitor all users in the system</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span className="admin-stat-number">{users.length}</span>
          <span className="admin-stat-label">Total Users</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{users.filter(u => u.status === 'active').length}</span>
          <span className="admin-stat-label">Active Users</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{users.filter(u => u.status === 'inactive').length}</span>
          <span className="admin-stat-label">Inactive Users</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{users.filter(u => u.status === 'banned').length}</span>
          <span className="admin-stat-label">Banned Users</span>
        </div>
      </div>

      <div className="admin-card">
        <div className="users-controls">
          <div className="search-container">
            <MdSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search users by username, name, or email..."
              className="admin-search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-container">
            <select
              className="admin-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive' | 'banned')}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="banned">Banned</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Activity</th>
                <th>Statistics</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      {getStatusIcon(user.status)}
                      <div>
                        <div className="user-name">@{user.username}</div>
                        <div className="user-full-name">{user.firstName} {user.lastName}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="contact-info">
                      <div>{user.email}</div>
                      <div className="telegram-id">TG: {user.telegramId}</div>
                    </div>
                  </td>
                  <td>{getStatusBadge(user.status)}</td>
                  <td>
                    <div className="activity-info">
                      <div>Joined: {user.joinDate}</div>
                      <div className="last-active">Last: {user.lastActive}</div>
                    </div>
                  </td>
                  <td>
                    <div className="user-stats">
                      <div>{user.secretsCount} secrets</div>
                      <div>{user.viewsCount} views</div>
                      <div className={user.reportsCount > 0 ? 'reports-warning' : ''}>
                        {user.reportsCount} reports
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="admin-btn admin-btn-small"
                        onClick={() => handleUserAction('edit', user.id)}
                        title="Edit User"
                      >
                        <MdEdit />
                      </button>
                      <button 
                        className="admin-btn admin-btn-small admin-btn-danger"
                        onClick={() => handleUserAction('ban', user.id)}
                        title="Ban User"
                      >
                        <MdBlock />
                      </button>
                      <button 
                        className="admin-btn admin-btn-small admin-btn-danger"
                        onClick={() => handleUserAction('delete', user.id)}
                        title="Delete User"
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="no-results">
            <p>No users found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;