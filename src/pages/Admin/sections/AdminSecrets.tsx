import React, { useState } from 'react';
import { MdSearch, MdVisibility, MdDelete, MdFlag, MdLock, MdPublic, MdSchedule, MdPerson } from 'react-icons/md';

interface Secret {
  id: string;
  title: string;
  type: 'text' | 'file' | 'image' | 'document';
  owner: string;
  createdAt: string;
  expiresAt: string | null;
  viewsCount: number;
  maxViews: number | null;
  status: 'active' | 'expired' | 'flagged' | 'deleted';
  isPublic: boolean;
  size: string;
  reportsCount: number;
}

const AdminSecrets: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'text' | 'file' | 'image' | 'document'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'expired' | 'flagged' | 'deleted'>('all');

  const secrets: Secret[] = [
    {
      id: '1',
      title: 'API Keys for Production',
      type: 'text',
      owner: 'crypto_master',
      createdAt: '2024-01-15 10:30',
      expiresAt: '2024-02-15 10:30',
      viewsCount: 5,
      maxViews: 10,
      status: 'active',
      isPublic: false,
      size: '2.1 KB',
      reportsCount: 0
    },
    {
      id: '2',
      title: 'Database Backup',
      type: 'file',
      owner: 'secure_dev',
      createdAt: '2024-01-14 15:45',
      expiresAt: null,
      viewsCount: 12,
      maxViews: null,
      status: 'active',
      isPublic: false,
      size: '45.2 MB',
      reportsCount: 0
    },
    {
      id: '3',
      title: 'Confidential Document',
      type: 'document',
      owner: 'privacy_pro',
      createdAt: '2024-01-13 09:20',
      expiresAt: '2024-01-20 09:20',
      viewsCount: 8,
      maxViews: 15,
      status: 'flagged',
      isPublic: false,
      size: '1.8 MB',
      reportsCount: 2
    },
    {
      id: '4',
      title: 'Security Screenshots',
      type: 'image',
      owner: 'vault_keeper',
      createdAt: '2024-01-12 14:10',
      expiresAt: '2024-01-19 14:10',
      viewsCount: 3,
      maxViews: 5,
      status: 'active',
      isPublic: true,
      size: '3.4 MB',
      reportsCount: 0
    },
    {
      id: '5',
      title: 'Expired Password List',
      type: 'text',
      owner: 'cipher_sage',
      createdAt: '2024-01-10 11:30',
      expiresAt: '2024-01-12 11:30',
      viewsCount: 10,
      maxViews: 10,
      status: 'expired',
      isPublic: false,
      size: '856 B',
      reportsCount: 0
    },
    {
      id: '6',
      title: 'Malicious Content',
      type: 'file',
      owner: 'data_guardian',
      createdAt: '2024-01-11 16:20',
      expiresAt: null,
      viewsCount: 1,
      maxViews: null,
      status: 'deleted',
      isPublic: false,
      size: '12.5 KB',
      reportsCount: 5
    }
  ];

  const filteredSecrets = secrets.filter(secret => {
    const matchesSearch = secret.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         secret.owner.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || secret.type === filterType;
    const matchesStatus = filterStatus === 'all' || secret.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="admin-badge admin-badge-success">Active</span>;
      case 'expired':
        return <span className="admin-badge admin-badge-warning">Expired</span>;
      case 'flagged':
        return <span className="admin-badge admin-badge-danger">Flagged</span>;
      case 'deleted':
        return <span className="admin-badge admin-badge-dark">Deleted</span>;
      default:
        return <span className="admin-badge admin-badge-info">Unknown</span>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text':
        return <span className="type-icon text">T</span>;
      case 'file':
        return <span className="type-icon file">F</span>;
      case 'image':
        return <span className="type-icon image">I</span>;
      case 'document':
        return <span className="type-icon document">D</span>;
      default:
        return <span className="type-icon default">?</span>;
    }
  };

  const handleSecretAction = (action: string, secretId: string) => {
    console.log(`${action} secret ${secretId}`);
    // Implement secret actions here
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString() + ' ' + new Date(dateString).toLocaleTimeString();
  };

  return (
    <div className="admin-secrets">
      <div className="admin-header">
        <h1>Secrets Management</h1>
        <p>Monitor and moderate all secrets in the system</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span className="admin-stat-number">{secrets.length}</span>
          <span className="admin-stat-label">Total Secrets</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{secrets.filter(s => s.status === 'active').length}</span>
          <span className="admin-stat-label">Active Secrets</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{secrets.filter(s => s.status === 'flagged').length}</span>
          <span className="admin-stat-label">Flagged Secrets</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{secrets.reduce((sum, s) => sum + s.viewsCount, 0)}</span>
          <span className="admin-stat-label">Total Views</span>
        </div>
      </div>

      <div className="admin-card">
        <div className="secrets-controls">
          <div className="search-container">
            <MdSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search secrets by title or owner..."
              className="admin-search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-container">
            <select
              className="admin-filter"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | 'text' | 'file' | 'image' | 'document')}
            >
              <option value="all">All Types</option>
              <option value="text">Text</option>
              <option value="file">File</option>
              <option value="image">Image</option>
              <option value="document">Document</option>
            </select>
            
            <select
              className="admin-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'expired' | 'flagged' | 'deleted')}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="flagged">Flagged</option>
              <option value="deleted">Deleted</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Secret</th>
                <th>Owner</th>
                <th>Type & Size</th>
                <th>Status</th>
                <th>Views</th>
                <th>Dates</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSecrets.map((secret) => (
                <tr key={secret.id}>
                  <td>
                    <div className="secret-info">
                      {getTypeIcon(secret.type)}
                      <div>
                        <div className="secret-title">{secret.title}</div>
                        <div className="secret-meta">
                          {secret.isPublic ? <MdPublic className="visibility-icon public" /> : <MdLock className="visibility-icon private" />}
                          {secret.reportsCount > 0 && (
                            <span className="reports-count">
                              <MdFlag className="flag-icon" />
                              {secret.reportsCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="owner-info">
                      <MdPerson className="owner-icon" />
                      @{secret.owner}
                    </div>
                  </td>
                  <td>
                    <div className="type-size-info">
                      <div className="secret-type">{secret.type.toUpperCase()}</div>
                      <div className="secret-size">{secret.size}</div>
                    </div>
                  </td>
                  <td>{getStatusBadge(secret.status)}</td>
                  <td>
                    <div className="views-info">
                      <div>{secret.viewsCount} views</div>
                      {secret.maxViews && (
                        <div className="max-views">max: {secret.maxViews}</div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="dates-info">
                      <div className="created-date">
                        Created: {formatDate(secret.createdAt)}
                      </div>
                      {secret.expiresAt && (
                        <div className="expires-date">
                          <MdSchedule className="schedule-icon" />
                          Expires: {formatDate(secret.expiresAt)}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="admin-btn admin-btn-small"
                        onClick={() => handleSecretAction('view', secret.id)}
                        title="View Secret"
                      >
                        <MdVisibility />
                      </button>
                      <button 
                        className="admin-btn admin-btn-small admin-btn-warning"
                        onClick={() => handleSecretAction('flag', secret.id)}
                        title="Flag Secret"
                      >
                        <MdFlag />
                      </button>
                      <button 
                        className="admin-btn admin-btn-small admin-btn-danger"
                        onClick={() => handleSecretAction('delete', secret.id)}
                        title="Delete Secret"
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

        {filteredSecrets.length === 0 && (
          <div className="no-results">
            <p>No secrets found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSecrets;