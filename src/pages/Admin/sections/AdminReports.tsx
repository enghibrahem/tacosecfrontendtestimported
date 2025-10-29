import React, { useState } from 'react';
import { MdFlag, MdCheck, MdClose, MdVisibility, MdPerson, MdSchedule, MdWarning, MdInfo } from 'react-icons/md';

interface Report {
  id: string;
  reportedBy: string;
  reportedUser: string;
  secretId: string;
  secretTitle: string;
  reason: 'spam' | 'inappropriate' | 'copyright' | 'harassment' | 'other';
  description: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
}

const AdminReports: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'investigating' | 'resolved' | 'dismissed'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'low' | 'medium' | 'high' | 'critical'>('all');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const reports: Report[] = [
    {
      id: '1',
      reportedBy: 'user123',
      reportedUser: 'vault_keeper',
      secretId: 'secret_456',
      secretTitle: 'Suspicious File Upload',
      reason: 'inappropriate',
      description: 'This file contains inappropriate content that violates community guidelines.',
      status: 'pending',
      priority: 'high',
      createdAt: '2024-01-15 14:30',
      updatedAt: '2024-01-15 14:30',
      assignedTo: 'admin1'
    },
    {
      id: '2',
      reportedBy: 'secure_user',
      reportedUser: 'spam_account',
      secretId: 'secret_789',
      secretTitle: 'Repeated Spam Content',
      reason: 'spam',
      description: 'User is repeatedly posting spam content and promotional material.',
      status: 'investigating',
      priority: 'medium',
      createdAt: '2024-01-14 10:15',
      updatedAt: '2024-01-15 09:20',
      assignedTo: 'admin2'
    },
    {
      id: '3',
      reportedBy: 'content_mod',
      reportedUser: 'copyright_violator',
      secretId: 'secret_321',
      secretTitle: 'Copyrighted Material',
      reason: 'copyright',
      description: 'This content appears to be copyrighted material shared without permission.',
      status: 'resolved',
      priority: 'high',
      createdAt: '2024-01-13 16:45',
      updatedAt: '2024-01-14 11:30'
    },
    {
      id: '4',
      reportedBy: 'privacy_advocate',
      reportedUser: 'harasser_user',
      secretId: 'secret_654',
      secretTitle: 'Harassment Messages',
      reason: 'harassment',
      description: 'User is sending threatening and harassing messages to other users.',
      status: 'pending',
      priority: 'critical',
      createdAt: '2024-01-15 12:00',
      updatedAt: '2024-01-15 12:00'
    },
    {
      id: '5',
      reportedBy: 'community_member',
      reportedUser: 'minor_issue',
      secretId: 'secret_987',
      secretTitle: 'Minor Policy Violation',
      reason: 'other',
      description: 'Content slightly violates community guidelines but not severely.',
      status: 'dismissed',
      priority: 'low',
      createdAt: '2024-01-12 08:30',
      updatedAt: '2024-01-13 14:15'
    }
  ];

  const filteredReports = reports.filter(report => {
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || report.priority === filterPriority;
    return matchesStatus && matchesPriority;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="admin-badge admin-badge-warning">Pending</span>;
      case 'investigating':
        return <span className="admin-badge admin-badge-info">Investigating</span>;
      case 'resolved':
        return <span className="admin-badge admin-badge-success">Resolved</span>;
      case 'dismissed':
        return <span className="admin-badge admin-badge-dark">Dismissed</span>;
      default:
        return <span className="admin-badge admin-badge-info">Unknown</span>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'low':
        return <span className="priority-badge priority-low">Low</span>;
      case 'medium':
        return <span className="priority-badge priority-medium">Medium</span>;
      case 'high':
        return <span className="priority-badge priority-high">High</span>;
      case 'critical':
        return <span className="priority-badge priority-critical">Critical</span>;
      default:
        return <span className="priority-badge priority-medium">Medium</span>;
    }
  };

  const getReasonIcon = (reason: string) => {
    switch (reason) {
      case 'spam':
        return <MdWarning className="reason-icon spam" />;
      case 'inappropriate':
        return <MdFlag className="reason-icon inappropriate" />;
      case 'copyright':
        return <MdInfo className="reason-icon copyright" />;
      case 'harassment':
        return <MdWarning className="reason-icon harassment" />;
      default:
        return <MdFlag className="reason-icon other" />;
    }
  };

  const handleReportAction = (action: 'resolve' | 'dismiss' | 'investigate', reportId: string) => {
    console.log(`${action} report ${reportId}`);
    // Implement report actions here
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString() + ' ' + new Date(dateString).toLocaleTimeString();
  };

  return (
    <div className="admin-reports">
      <div className="admin-header">
        <h1>Reports Management</h1>
        <p>Review and moderate user reports and content violations</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span className="admin-stat-number">{reports.length}</span>
          <span className="admin-stat-label">Total Reports</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{reports.filter(r => r.status === 'pending').length}</span>
          <span className="admin-stat-label">Pending</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{reports.filter(r => r.priority === 'critical' || r.priority === 'high').length}</span>
          <span className="admin-stat-label">High Priority</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-number">{reports.filter(r => r.status === 'resolved').length}</span>
          <span className="admin-stat-label">Resolved</span>
        </div>
      </div>

      <div className="admin-card">
        <div className="reports-controls">
          <div className="filter-container">
            <select
              className="admin-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'pending' | 'investigating' | 'resolved' | 'dismissed')}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
              <option value="dismissed">Dismissed</option>
            </select>
            
            <select
              className="admin-filter"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value as 'all' | 'low' | 'medium' | 'high' | 'critical')}
            >
              <option value="all">All Priority</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Report Details</th>
                <th>Reported Content</th>
                <th>Reporter</th>
                <th>Status & Priority</th>
                <th>Dates</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id} className={report.priority === 'critical' ? 'critical-row' : ''}>
                  <td>
                    <div className="report-details">
                      {getReasonIcon(report.reason)}
                      <div>
                        <div className="report-reason">{report.reason.toUpperCase()}</div>
                        <div className="report-id">#{report.id}</div>
                        {report.assignedTo && (
                          <div className="assigned-to">Assigned to: {report.assignedTo}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="content-info">
                      <div className="secret-title">{report.secretTitle}</div>
                      <div className="reported-user">
                        <MdPerson className="user-icon" />
                        @{report.reportedUser}
                      </div>
                      <div className="secret-id">Secret: {report.secretId}</div>
                    </div>
                  </td>
                  <td>
                    <div className="reporter-info">
                      <MdPerson className="reporter-icon" />
                      @{report.reportedBy}
                    </div>
                  </td>
                  <td>
                    <div className="status-priority">
                      {getStatusBadge(report.status)}
                      {getPriorityBadge(report.priority)}
                    </div>
                  </td>
                  <td>
                    <div className="dates-info">
                      <div className="created-date">
                        <MdSchedule className="date-icon" />
                        {formatDate(report.createdAt)}
                      </div>
                      {report.updatedAt !== report.createdAt && (
                        <div className="updated-date">
                          Updated: {formatDate(report.updatedAt)}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="admin-btn admin-btn-small"
                        onClick={() => setSelectedReport(report)}
                        title="View Details"
                      >
                        <MdVisibility />
                      </button>
                      {report.status === 'pending' && (
                        <>
                          <button 
                            className="admin-btn admin-btn-small admin-btn-success"
                            onClick={() => handleReportAction('resolve', report.id)}
                            title="Resolve Report"
                          >
                            <MdCheck />
                          </button>
                          <button 
                            className="admin-btn admin-btn-small admin-btn-danger"
                            onClick={() => handleReportAction('dismiss', report.id)}
                            title="Dismiss Report"
                          >
                            <MdClose />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReports.length === 0 && (
          <div className="no-results">
            <p>No reports found matching your criteria.</p>
          </div>
        )}
      </div>
      
      {selectedReport && (
        <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Report Details</h3>
              <button 
                className="modal-close"
                onClick={() => setSelectedReport(null)}
              >
                <MdClose />
              </button>
            </div>
            <div className="modal-body">
              <div className="report-detail-grid">
                <div className="detail-item">
                  <label>Report ID:</label>
                  <span>#{selectedReport.id}</span>
                </div>
                <div className="detail-item">
                  <label>Reason:</label>
                  <span>{selectedReport.reason.toUpperCase()}</span>
                </div>
                <div className="detail-item">
                  <label>Status:</label>
                  {getStatusBadge(selectedReport.status)}
                </div>
                <div className="detail-item">
                  <label>Priority:</label>
                  {getPriorityBadge(selectedReport.priority)}
                </div>
                <div className="detail-item">
                  <label>Reported By:</label>
                  <span>@{selectedReport.reportedBy}</span>
                </div>
                <div className="detail-item">
                  <label>Reported User:</label>
                  <span>@{selectedReport.reportedUser}</span>
                </div>
                <div className="detail-item">
                  <label>Secret Title:</label>
                  <span>{selectedReport.secretTitle}</span>
                </div>
                <div className="detail-item">
                  <label>Secret ID:</label>
                  <span>{selectedReport.secretId}</span>
                </div>
              </div>
              <div className="description-section">
                <label>Description:</label>
                <p>{selectedReport.description}</p>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="admin-btn admin-btn-success"
                onClick={() => handleReportAction('resolve', selectedReport.id)}
              >
                Resolve Report
              </button>
              <button 
                className="admin-btn admin-btn-warning"
                onClick={() => handleReportAction('investigate', selectedReport.id)}
              >
                Start Investigation
              </button>
              <button 
                className="admin-btn admin-btn-danger"
                onClick={() => handleReportAction('dismiss', selectedReport.id)}
              >
                Dismiss Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminReports;