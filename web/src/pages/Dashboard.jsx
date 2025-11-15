import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, FileText, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { getAlerts, getReports, getAnalyticsData } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    activeAlerts: 0,
    pendingReports: 0,
    validatedReports: 0,
    totalReports: 0,
  });
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Load alerts
      const alerts = await getAlerts({ limit: 10 });
      const activeAlerts = alerts.filter((alert) => {
        const now = new Date();
        const start = alert.startTime?.toDate();
        const end = alert.endTime?.toDate();
        return start && end && now >= start && now <= end;
      });
      setRecentAlerts(alerts.slice(0, 5));

      // Load reports
      const allReports = await getReports({ limit: 10 });
      const pendingReports = allReports.filter((r) => r.status === 'pending');
      const validatedReports = allReports.filter((r) => r.validated === true);
      setRecentReports(allReports.slice(0, 5));

      // Load analytics
      const analyticsData = await getAnalyticsData('7d');
      setAnalytics(analyticsData);

      setStats({
        activeAlerts: activeAlerts.length,
        pendingReports: pendingReports.length,
        validatedReports: validatedReports.length,
        totalReports: allReports.length,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Unknown';
    const d = date.toDate ? date.toDate() : new Date(date);
    return d.toLocaleDateString('en-ZA', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <StatCard
          icon={Bell}
          title="Active Alerts"
          value={stats.activeAlerts}
          color="#f44336"
          link="/alerts"
        />
        <StatCard
          icon={FileText}
          title="Pending Reports"
          value={stats.pendingReports}
          color="#ff9800"
          link="/reports?status=pending"
        />
        <StatCard
          icon={CheckCircle}
          title="Validated Reports"
          value={stats.validatedReports}
          color="#4caf50"
          link="/reports?validated=true"
        />
        <StatCard
          icon={TrendingUp}
          title="Total Reports (7d)"
          value={analytics?.reportsCount || 0}
          color="#2196f3"
          link="/analytics"
        />
      </div>

      {analytics && (
        <div className="dashboard-section">
          <h2>Validation Rate</h2>
          <div className="validation-rate">
            <div className="rate-value">{analytics.validationRate.toFixed(1)}%</div>
            <div className="rate-bar">
              <div
                className="rate-fill"
                style={{ width: `${analytics.validationRate}%` }}
              />
            </div>
            <p className="rate-description">
              {analytics.validatedCount} of {analytics.reportsCount} reports validated
            </p>
          </div>
        </div>
      )}

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Alerts</h2>
            <Link to="/alerts" className="view-all-link">
              View All →
            </Link>
          </div>
          {recentAlerts.length === 0 ? (
            <div className="empty-state">
              <AlertTriangle size={48} color="#ccc" />
              <p>No alerts found</p>
            </div>
          ) : (
            <div className="alerts-list">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="alert-item">
                  <div className="alert-content">
                    <h3>{alert.title || 'Load Reduction Alert'}</h3>
                    <p className="alert-time">
                      {formatDate(alert.startTime)} - {formatDate(alert.endTime)}
                    </p>
                    {alert.feederId && (
                      <span className="alert-feeder">{alert.feederId}</span>
                    )}
                  </div>
                  <div className="alert-status">
                    {new Date() >= alert.startTime?.toDate() &&
                    new Date() <= alert.endTime?.toDate() ? (
                      <span className="status-badge active">Active</span>
                    ) : (
                      <span className="status-badge">Inactive</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Reports</h2>
            <Link to="/reports" className="view-all-link">
              View All →
            </Link>
          </div>
          {recentReports.length === 0 ? (
            <div className="empty-state">
              <FileText size={48} color="#ccc" />
              <p>No reports found</p>
            </div>
          ) : (
            <div className="reports-list">
              {recentReports.map((report) => (
                <div key={report.id} className="report-item">
                  <div className="report-content">
                    <h3>{report.type || 'Unknown Type'}</h3>
                    <p className="report-description" title={report.description}>
                      {report.description?.substring(0, 60) || 'No description'}...
                    </p>
                    <p className="report-time">{formatDate(report.timestamp)}</p>
                  </div>
                  <div className="report-status">
                    <span
                      className={`status-badge ${
                        report.validated ? 'validated' : 'pending'
                      }`}
                    >
                      {report.validated ? 'Validated' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, title, value, color, link }) => {
  const content = (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: `${color}20`, color }}>
        <Icon size={24} />
      </div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );

  if (link) {
    return <Link to={link} className="stat-link">{content}</Link>;
  }

  return content;
};

export default Dashboard;

