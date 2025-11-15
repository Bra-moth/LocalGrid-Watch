import React, { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import { getAnalyticsData, getReports } from '../services/api';
import './Analytics.css';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [timeRange, setTimeRange] = useState('7d');
  const [loading, setLoading] = useState(true);
  const [reportsByType, setReportsByType] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const data = await getAnalyticsData(timeRange);
      setAnalytics(data);

      // Format reports by type for chart
      const typeData = Object.entries(data.reportsByType || {}).map(([name, value]) => ({
        name,
        value,
      }));
      setReportsByType(typeData);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#1a237e', '#283593', '#3949ab', '#5c6bc0', '#7986cb'];

  if (loading) {
    return <div className="loading">Loading analytics...</div>;
  }

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h1>Analytics Dashboard</h1>
        <div className="time-range-selector">
          <button
            className={timeRange === '7d' ? 'active' : ''}
            onClick={() => setTimeRange('7d')}
          >
            7 Days
          </button>
          <button
            className={timeRange === '30d' ? 'active' : ''}
            onClick={() => setTimeRange('30d')}
          >
            30 Days
          </button>
          <button
            className={timeRange === '90d' ? 'active' : ''}
            onClick={() => setTimeRange('90d')}
          >
            90 Days
          </button>
        </div>
      </div>

      <div className="analytics-stats">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e3f2fd' }}>
            <FileText size={24} color="#1a237e" />
          </div>
          <div className="stat-info">
            <h3>Total Reports</h3>
            <p className="stat-value">{analytics?.reportsCount || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e8f5e9' }}>
            <CheckCircle size={24} color="#4caf50" />
          </div>
          <div className="stat-info">
            <h3>Validated</h3>
            <p className="stat-value">{analytics?.validatedCount || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fff3e0' }}>
            <TrendingUp size={24} color="#ff9800" />
          </div>
          <div className="stat-info">
            <h3>Validation Rate</h3>
            <p className="stat-value">
              {analytics?.validationRate?.toFixed(1) || 0}%
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#ffebee' }}>
            <AlertTriangle size={24} color="#f44336" />
          </div>
          <div className="stat-info">
            <h3>Alerts Created</h3>
            <p className="stat-value">{analytics?.alertsCount || 0}</p>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h2>Reports by Type</h2>
          {reportsByType.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={reportsByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {reportsByType.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data">No data available</div>
          )}
        </div>

        <div className="chart-card">
          <h2>Report Distribution</h2>
          {reportsByType.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reportsByType}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#1a237e" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data">No data available</div>
          )}
        </div>
      </div>

      <div className="insights-section">
        <h2>Key Insights</h2>
        <div className="insights-grid">
          <div className="insight-card">
            <h3>Validation Performance</h3>
            <p>
              {analytics?.validationRate >= 70
                ? 'Excellent validation rate. Most reports are actionable.'
                : analytics?.validationRate >= 50
                ? 'Good validation rate. Continue monitoring report quality.'
                : 'Validation rate needs improvement. Review reporting guidelines.'}
            </p>
          </div>

          <div className="insight-card">
            <h3>Report Volume</h3>
            <p>
              {analytics?.reportsCount > 100
                ? 'High report volume indicates strong community engagement.'
                : analytics?.reportsCount > 50
                ? 'Moderate report volume. Consider increasing awareness.'
                : 'Low report volume. Consider outreach campaigns.'}
            </p>
          </div>

          <div className="insight-card">
            <h3>Most Common Issues</h3>
            <p>
              {reportsByType.length > 0
                ? `The most reported issue type is "${reportsByType[0]?.name || 'N/A'}". Focus resources on addressing this category.`
                : 'Insufficient data to determine common issues.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

