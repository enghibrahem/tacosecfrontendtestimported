import React, { useState } from 'react';
import { MdTrendingUp, MdTrendingDown, MdPeople, MdLock, MdVisibility, MdSchedule, MdDateRange } from 'react-icons/md';

interface AnalyticsData {
  period: string;
  users: number;
  secrets: number;
  views: number;
  reports: number;
}

interface MetricCard {
  title: string;
  value: number;
  change: number;
  trend: 'up' | 'down';
  icon: React.ReactNode;
}

const AdminAnalytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  const analyticsData: AnalyticsData[] = [
    { period: 'Jan 1', users: 120, secrets: 450, views: 2340, reports: 5 },
    { period: 'Jan 8', users: 135, secrets: 520, views: 2890, reports: 3 },
    { period: 'Jan 15', users: 142, secrets: 580, views: 3120, reports: 7 },
    { period: 'Jan 22', users: 158, secrets: 640, views: 3450, reports: 4 },
    { period: 'Jan 29', users: 167, secrets: 720, views: 3890, reports: 6 },
    { period: 'Feb 5', users: 175, secrets: 780, views: 4120, reports: 2 },
    { period: 'Feb 12', users: 189, secrets: 850, views: 4560, reports: 8 }
  ];

  const metricCards: MetricCard[] = [
    {
      title: 'Total Users',
      value: 189,
      change: 12.5,
      trend: 'up',
      icon: <MdPeople />
    },
    {
      title: 'Active Secrets',
      value: 850,
      change: 8.9,
      trend: 'up',
      icon: <MdLock />
    },
    {
      title: 'Total Views',
      value: 4560,
      change: 15.2,
      trend: 'up',
      icon: <MdVisibility />
    },
    {
      title: 'Reports',
      value: 8,
      change: -25.0,
      trend: 'down',
      icon: <MdSchedule />
    }
  ];

  const hourlyActivity = [
    { hour: '00', activity: 12 },
    { hour: '01', activity: 8 },
    { hour: '02', activity: 5 },
    { hour: '03', activity: 3 },
    { hour: '04', activity: 2 },
    { hour: '05', activity: 4 },
    { hour: '06', activity: 15 },
    { hour: '07', activity: 28 },
    { hour: '08', activity: 45 },
    { hour: '09', activity: 62 },
    { hour: '10', activity: 78 },
    { hour: '11', activity: 85 },
    { hour: '12', activity: 92 },
    { hour: '13', activity: 88 },
    { hour: '14', activity: 95 },
    { hour: '15', activity: 89 },
    { hour: '16', activity: 76 },
    { hour: '17', activity: 68 },
    { hour: '18', activity: 54 },
    { hour: '19', activity: 42 },
    { hour: '20', activity: 35 },
    { hour: '21', activity: 28 },
    { hour: '22', activity: 22 },
    { hour: '23', activity: 18 }
  ];

  const secretTypes = [
    { type: 'Text', count: 425, percentage: 50 },
    { type: 'Files', count: 255, percentage: 30 },
    { type: 'Images', count: 127, percentage: 15 },
    { type: 'Documents', count: 43, percentage: 5 }
  ];

  const maxActivity = Math.max(...hourlyActivity.map(h => h.activity));

  const renderTrendIcon = (trend: 'up' | 'down') => {
    return trend === 'up' ? 
      <MdTrendingUp className="trend-icon trend-up" /> : 
      <MdTrendingDown className="trend-icon trend-down" />;
  };

  const renderChart = () => {
    const maxValue = Math.max(...analyticsData.map(d => Math.max(d.users, d.secrets / 10, d.views / 100)));
    
    return (
      <div className="chart-container">
        <div className="chart-grid">
          {analyticsData.map((data, index) => (
            <div key={index} className="chart-bar-group">
              <div className="chart-bars">
                <div 
                  className="chart-bar users-bar"
                  style={{ height: `${(data.users / maxValue) * 100}%` }}
                  title={`Users: ${data.users}`}
                />
                <div 
                  className="chart-bar secrets-bar"
                  style={{ height: `${((data.secrets / 10) / maxValue) * 100}%` }}
                  title={`Secrets: ${data.secrets}`}
                />
                <div 
                  className="chart-bar views-bar"
                  style={{ height: `${((data.views / 100) / maxValue) * 100}%` }}
                  title={`Views: ${data.views}`}
                />
              </div>
              <div className="chart-label">{data.period}</div>
            </div>
          ))}
        </div>
        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-color users-color"></div>
            <span>Users</span>
          </div>
          <div className="legend-item">
            <div className="legend-color secrets-color"></div>
            <span>Secrets (÷10)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color views-color"></div>
            <span>Views (÷100)</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="admin-analytics">
      <div className="admin-header">
        <h1>Analytics Dashboard</h1>
        <p>Comprehensive insights and metrics for your platform</p>
      </div>

      <div className="period-selector">
        <MdDateRange className="period-icon" />
        <select
          className="admin-filter"
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value as '7d' | '30d' | '90d' | '1y')}
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      <div className="admin-stats-grid">
        {metricCards.map((metric, index) => (
          <div key={index} className="admin-stat-card metric-card">
            <div className="metric-header">
              <div className="metric-icon">{metric.icon}</div>
              <div className="metric-trend">
                {renderTrendIcon(metric.trend)}
                <span className={`trend-value ${metric.trend}`}>
                  {metric.change > 0 ? '+' : ''}{metric.change}%
                </span>
              </div>
            </div>
            <div className="metric-value">{metric.value.toLocaleString()}</div>
            <div className="metric-title">{metric.title}</div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <div className="card-header">
          <h3>Platform Growth Trends</h3>
          <p>User registration, secret creation, and view activity over time</p>
        </div>
        {renderChart()}
      </div>

      <div className="analytics-grid">
        <div className="admin-card">
          <div className="card-header">
            <h3>Activity by Hour</h3>
            <p>User activity distribution throughout the day</p>
          </div>
          <div className="hourly-chart">
            {hourlyActivity.map((hour, index) => (
              <div key={index} className="hour-bar-container">
                <div 
                  className="hour-bar"
                  style={{ height: `${(hour.activity / maxActivity) * 100}%` }}
                  title={`${hour.hour}:00 - ${hour.activity} activities`}
                />
                <div className="hour-label">{hour.hour}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card">
          <div className="card-header">
            <h3>Secret Types Distribution</h3>
            <p>Breakdown of content types shared on the platform</p>
          </div>
          <div className="types-distribution">
            {secretTypes.map((type, index) => (
              <div key={index} className="type-item">
                <div className="type-info">
                  <span className="type-name">{type.type}</span>
                  <span className="type-count">{type.count}</span>
                </div>
                <div className="type-bar-container">
                  <div 
                    className="type-bar"
                    style={{ width: `${type.percentage}%` }}
                  />
                </div>
                <span className="type-percentage">{type.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-card">
        <div className="card-header">
          <h3>Detailed Metrics</h3>
          <p>Additional platform statistics and insights</p>
        </div>
        <div className="detailed-metrics">
          <div className="metric-row">
            <div className="metric-item">
              <span className="metric-label">Average Secrets per User</span>
              <span className="metric-value">4.5</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Average Views per Secret</span>
              <span className="metric-value">5.4</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Most Active Hour</span>
              <span className="metric-value">14:00</span>
            </div>
          </div>
          <div className="metric-row">
            <div className="metric-item">
              <span className="metric-label">Secrets Created Today</span>
              <span className="metric-value">23</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">New Users This Week</span>
              <span className="metric-value">14</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Report Resolution Rate</span>
              <span className="metric-value">92%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;