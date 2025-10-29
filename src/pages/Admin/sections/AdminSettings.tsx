import React, { useState } from 'react';
import { MdSave, MdRefresh, MdSecurity, MdNotifications, MdStorage, MdPeople, MdSchedule, MdWarning } from 'react-icons/md';

interface SystemSettings {
  maxSecretSize: number;
  defaultExpirationDays: number;
  maxViewsPerSecret: number;
  allowPublicSecrets: boolean;
  requireEmailVerification: boolean;
  enableTelegramIntegration: boolean;
  autoDeleteExpiredSecrets: boolean;
  enableReports: boolean;
  maxReportsPerUser: number;
  maintenanceMode: boolean;
}

interface NotificationSettings {
  emailNotifications: boolean;
  newUserRegistrations: boolean;
  reportSubmissions: boolean;
  systemAlerts: boolean;
  weeklyReports: boolean;
}

const AdminSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'system' | 'notifications' | 'security' | 'storage'>('system');
  const [hasChanges, setHasChanges] = useState(false);

  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    maxSecretSize: 50,
    defaultExpirationDays: 30,
    maxViewsPerSecret: 100,
    allowPublicSecrets: true,
    requireEmailVerification: true,
    enableTelegramIntegration: true,
    autoDeleteExpiredSecrets: true,
    enableReports: true,
    maxReportsPerUser: 10,
    maintenanceMode: false
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    newUserRegistrations: true,
    reportSubmissions: true,
    systemAlerts: true,
    weeklyReports: false
  });

  const handleSystemSettingChange = (key: keyof SystemSettings, value: string | number | boolean) => {
    setSystemSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleNotificationSettingChange = (key: keyof NotificationSettings, value: boolean) => {
    setNotificationSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSaveSettings = () => {
    console.log('Saving settings...', { systemSettings, notificationSettings });
    setHasChanges(false);
  };

  const handleResetSettings = () => {
    setSystemSettings({
      maxSecretSize: 50,
      defaultExpirationDays: 30,
      maxViewsPerSecret: 100,
      allowPublicSecrets: true,
      requireEmailVerification: true,
      enableTelegramIntegration: true,
      autoDeleteExpiredSecrets: true,
      enableReports: true,
      maxReportsPerUser: 10,
      maintenanceMode: false
    });
    setNotificationSettings({
      emailNotifications: true,
      newUserRegistrations: true,
      reportSubmissions: true,
      systemAlerts: true,
      weeklyReports: false
    });
    setHasChanges(true);
  };

  const renderSystemSettings = () => (
    <div className="settings-section">
      <h3><MdSecurity className="section-icon" /> System Configuration</h3>
      
      <div className="settings-grid">
        <div className="setting-item">
          <label>Maximum Secret Size (MB)</label>
          <input
            type="number"
            min="1"
            max="1000"
            value={systemSettings.maxSecretSize}
            onChange={(e) => handleSystemSettingChange('maxSecretSize', parseInt(e.target.value))}
            className="admin-input"
          />
          <small>Maximum file size allowed for secret uploads</small>
        </div>

        <div className="setting-item">
          <label>Default Expiration (Days)</label>
          <input
            type="number"
            min="1"
            max="365"
            value={systemSettings.defaultExpirationDays}
            onChange={(e) => handleSystemSettingChange('defaultExpirationDays', parseInt(e.target.value))}
            className="admin-input"
          />
          <small>Default expiration time for new secrets</small>
        </div>

        <div className="setting-item">
          <label>Maximum Views per Secret</label>
          <input
            type="number"
            min="1"
            max="10000"
            value={systemSettings.maxViewsPerSecret}
            onChange={(e) => handleSystemSettingChange('maxViewsPerSecret', parseInt(e.target.value))}
            className="admin-input"
          />
          <small>Maximum number of views allowed per secret</small>
        </div>

        <div className="setting-item">
          <label>Maximum Reports per User</label>
          <input
            type="number"
            min="1"
            max="100"
            value={systemSettings.maxReportsPerUser}
            onChange={(e) => handleSystemSettingChange('maxReportsPerUser', parseInt(e.target.value))}
            className="admin-input"
          />
          <small>Maximum reports a user can submit per day</small>
        </div>
      </div>

      <div className="settings-toggles">
        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={systemSettings.allowPublicSecrets}
              onChange={(e) => handleSystemSettingChange('allowPublicSecrets', e.target.checked)}
            />
            <span className="toggle-label">Allow Public Secrets</span>
          </label>
          <small>Allow users to create publicly accessible secrets</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={systemSettings.requireEmailVerification}
              onChange={(e) => handleSystemSettingChange('requireEmailVerification', e.target.checked)}
            />
            <span className="toggle-label">Require Email Verification</span>
          </label>
          <small>Require users to verify their email before creating secrets</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={systemSettings.enableTelegramIntegration}
              onChange={(e) => handleSystemSettingChange('enableTelegramIntegration', e.target.checked)}
            />
            <span className="toggle-label">Enable Telegram Integration</span>
          </label>
          <small>Allow users to connect their Telegram accounts</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={systemSettings.autoDeleteExpiredSecrets}
              onChange={(e) => handleSystemSettingChange('autoDeleteExpiredSecrets', e.target.checked)}
            />
            <span className="toggle-label">Auto-Delete Expired Secrets</span>
          </label>
          <small>Automatically delete secrets when they expire</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={systemSettings.enableReports}
              onChange={(e) => handleSystemSettingChange('enableReports', e.target.checked)}
            />
            <span className="toggle-label">Enable User Reports</span>
          </label>
          <small>Allow users to report inappropriate content</small>
        </div>

        <div className="toggle-item maintenance-toggle">
          <label>
            <input
              type="checkbox"
              checked={systemSettings.maintenanceMode}
              onChange={(e) => handleSystemSettingChange('maintenanceMode', e.target.checked)}
            />
            <span className="toggle-label">
              <MdWarning className="warning-icon" />
              Maintenance Mode
            </span>
          </label>
          <small>Enable maintenance mode to restrict access</small>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="settings-section">
      <h3><MdNotifications className="section-icon" /> Notification Settings</h3>
      
      <div className="settings-toggles">
        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={notificationSettings.emailNotifications}
              onChange={(e) => handleNotificationSettingChange('emailNotifications', e.target.checked)}
            />
            <span className="toggle-label">Email Notifications</span>
          </label>
          <small>Enable email notifications for admin activities</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={notificationSettings.newUserRegistrations}
              onChange={(e) => handleNotificationSettingChange('newUserRegistrations', e.target.checked)}
            />
            <span className="toggle-label">New User Registrations</span>
          </label>
          <small>Get notified when new users register</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={notificationSettings.reportSubmissions}
              onChange={(e) => handleNotificationSettingChange('reportSubmissions', e.target.checked)}
            />
            <span className="toggle-label">Report Submissions</span>
          </label>
          <small>Get notified when users submit reports</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={notificationSettings.systemAlerts}
              onChange={(e) => handleNotificationSettingChange('systemAlerts', e.target.checked)}
            />
            <span className="toggle-label">System Alerts</span>
          </label>
          <small>Get notified about system errors and alerts</small>
        </div>

        <div className="toggle-item">
          <label>
            <input
              type="checkbox"
              checked={notificationSettings.weeklyReports}
              onChange={(e) => handleNotificationSettingChange('weeklyReports', e.target.checked)}
            />
            <span className="toggle-label">Weekly Reports</span>
          </label>
          <small>Receive weekly analytics and activity reports</small>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="settings-section">
      <h3><MdSecurity className="section-icon" /> Security Settings</h3>
      
      <div className="security-info">
        <div className="info-card">
          <h4>Encryption Status</h4>
          <div className="status-item">
            <span className="status-label">Database Encryption:</span>
            <span className="status-value enabled">Enabled</span>
          </div>
          <div className="status-item">
            <span className="status-label">File Encryption:</span>
            <span className="status-value enabled">AES-256</span>
          </div>
          <div className="status-item">
            <span className="status-label">Transport Security:</span>
            <span className="status-value enabled">TLS 1.3</span>
          </div>
        </div>

        <div className="info-card">
          <h4>Access Control</h4>
          <div className="status-item">
            <span className="status-label">Two-Factor Authentication:</span>
            <span className="status-value enabled">Required</span>
          </div>
          <div className="status-item">
            <span className="status-label">Session Timeout:</span>
            <span className="status-value">24 hours</span>
          </div>
          <div className="status-item">
            <span className="status-label">Failed Login Attempts:</span>
            <span className="status-value">5 max</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStorageSettings = () => (
    <div className="settings-section">
      <h3><MdStorage className="section-icon" /> Storage Information</h3>
      
      <div className="storage-info">
        <div className="storage-card">
          <h4>Storage Usage</h4>
          <div className="storage-item">
            <span className="storage-label">Total Storage:</span>
            <span className="storage-value">1.2 TB</span>
          </div>
          <div className="storage-item">
            <span className="storage-label">Used Storage:</span>
            <span className="storage-value">456 GB (38%)</span>
          </div>
          <div className="storage-item">
            <span className="storage-label">Available Storage:</span>
            <span className="storage-value">744 GB</span>
          </div>
          <div className="storage-progress">
            <div className="progress-bar" style={{ width: '38%' }}></div>
          </div>
        </div>

        <div className="storage-card">
          <h4>File Statistics</h4>
          <div className="storage-item">
            <span className="storage-label">Total Files:</span>
            <span className="storage-value">12,456</span>
          </div>
          <div className="storage-item">
            <span className="storage-label">Active Secrets:</span>
            <span className="storage-value">8,234</span>
          </div>
          <div className="storage-item">
            <span className="storage-label">Expired Secrets:</span>
            <span className="storage-value">4,222</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-settings">
      <div className="admin-header">
        <h1>Admin Settings</h1>
        <p>Configure system settings and preferences</p>
      </div>

      <div className="settings-tabs">
        <button
          className={`tab-button ${activeTab === 'system' ? 'active' : ''}`}
          onClick={() => setActiveTab('system')}
        >
          <MdSecurity />
          System
        </button>
        <button
          className={`tab-button ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          <MdNotifications />
          Notifications
        </button>
        <button
          className={`tab-button ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          <MdSecurity />
          Security
        </button>
        <button
          className={`tab-button ${activeTab === 'storage' ? 'active' : ''}`}
          onClick={() => setActiveTab('storage')}
        >
          <MdStorage />
          Storage
        </button>
      </div>

      <div className="admin-card">
        {activeTab === 'system' && renderSystemSettings()}
        {activeTab === 'notifications' && renderNotificationSettings()}
        {activeTab === 'security' && renderSecuritySettings()}
        {activeTab === 'storage' && renderStorageSettings()}

        {/* Action Buttons */}
        {(activeTab === 'system' || activeTab === 'notifications') && (
          <div className="settings-actions">
            <button
              className="admin-btn admin-btn-success"
              onClick={handleSaveSettings}
              disabled={!hasChanges}
            >
              <MdSave />
              Save Changes
            </button>
            <button
              className="admin-btn admin-btn-secondary"
              onClick={handleResetSettings}
            >
              <MdRefresh />
              Reset to Defaults
            </button>
          </div>
        )}
      </div>

      {hasChanges && (
        <div className="changes-indicator">
          <MdWarning />
          You have unsaved changes
        </div>
      )}
    </div>
  );
};

export default AdminSettings;