import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Eye, Filter } from 'lucide-react';
import { getReports, validateReport, rejectReport } from '../services/api';
import './ReportsManagement.css';

const ReportsManagement = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    type: '',
    validated: '',
  });

  useEffect(() => {
    loadReports();
  }, [filters]);

  const loadReports = async () => {
    try {
      setLoading(true);
      const data = await getReports(filters);
      setReports(data);
    } catch (error) {
      console.error('Error loading reports:', error);
      alert('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const handleValidate = async (reportId) => {
    if (!confirm('Mark this report as validated?')) return;

    try {
      await validateReport(reportId);
      loadReports();
      if (selectedReport?.id === reportId) {
        setSelectedReport(null);
      }
    } catch (error) {
      console.error('Error validating report:', error);
      alert('Failed to validate report');
    }
  };

  const handleReject = async (reportId) => {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;

    try {
      await rejectReport(reportId, reason);
      loadReports();
      if (selectedReport?.id === reportId) {
        setSelectedReport(null);
      }
    } catch (error) {
      console.error('Error rejecting report:', error);
      alert('Failed to reject report');
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Unknown';
    const d = date.toDate ? date.toDate() : new Date(date);
    return d.toLocaleString('en-ZA', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return <div className="loading">Loading reports...</div>;
  }

  return (
    <div className="reports-management">
      <div className="page-header">
        <h1>Reports Management</h1>
        <div className="header-actions">
          <button className="btn-filter" onClick={() => setFilters({})}>
            <Filter size={18} />
            Clear Filters
          </button>
        </div>
      </div>

      <div className="filters-panel">
        <div className="filter-group">
          <label>Status</label>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="validated">Validated</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Type</label>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="Illegal Connection">Illegal Connection</option>
            <option value="Meter Tampering">Meter Tampering</option>
            <option value="Infrastructure Damage">Infrastructure Damage</option>
            <option value="Safety Hazard">Safety Hazard</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Validation</label>
          <select
            value={filters.validated}
            onChange={(e) =>
              setFilters({
                ...filters,
                validated: e.target.value === '' ? '' : e.target.value === 'true',
              })
            }
          >
            <option value="">All</option>
            <option value="true">Validated</option>
            <option value="false">Not Validated</option>
          </select>
        </div>
      </div>

      <div className="reports-container">
        <div className="reports-list">
          {reports.length === 0 ? (
            <div className="empty-state">
              <p>No reports found matching your filters</p>
            </div>
          ) : (
            reports.map((report) => (
              <div
                key={report.id}
                className={`report-card ${
                  selectedReport?.id === report.id ? 'selected' : ''
                }`}
                onClick={() => setSelectedReport(report)}
              >
                <div className="report-card-header">
                  <h3>{report.type || 'Unknown Type'}</h3>
                  <span
                    className={`status-badge ${
                      report.validated ? 'validated' : 'pending'
                    }`}
                  >
                    {report.validated ? 'Validated' : 'Pending'}
                  </span>
                </div>
                <p className="report-preview">
                  {report.description?.substring(0, 100) || 'No description'}...
                </p>
                <div className="report-meta">
                  <span className="meta-item">
                    Priority: <strong>{report.priority || 'N/A'}</strong>
                  </span>
                  <span className="meta-item">{formatDate(report.timestamp)}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedReport && (
          <div className="report-detail">
            <div className="detail-header">
              <h2>Report Details</h2>
              <button
                className="btn-close"
                onClick={() => setSelectedReport(null)}
              >
                ×
              </button>
            </div>

            <div className="detail-content">
              <div className="detail-section">
                <label>Type</label>
                <p>{selectedReport.type || 'Not specified'}</p>
              </div>

              <div className="detail-section">
                <label>Priority</label>
                <p>
                  <span className={`priority-badge priority-${selectedReport.priority?.toLowerCase()}`}>
                    {selectedReport.priority || 'Not specified'}
                  </span>
                </p>
              </div>

              <div className="detail-section">
                <label>Description</label>
                <p>{selectedReport.description || 'No description provided'}</p>
              </div>

              {selectedReport.location && (
                <div className="detail-section">
                  <label>Location</label>
                  <p>{selectedReport.location}</p>
                </div>
              )}

              {selectedReport.location?.latitude && (
                <div className="detail-section">
                  <label>Coordinates</label>
                  <p>
                    {selectedReport.location.latitude.toFixed(6)},{' '}
                    {selectedReport.location.longitude.toFixed(6)}
                  </p>
                </div>
              )}

              <div className="detail-section">
                <label>Submitted</label>
                <p>{formatDate(selectedReport.timestamp)}</p>
              </div>

              <div className="detail-section">
                <label>Status</label>
                <p>
                  <span
                    className={`status-badge ${
                      selectedReport.validated ? 'validated' : 'pending'
                    }`}
                  >
                    {selectedReport.validated ? 'Validated' : 'Pending Review'}
                  </span>
                </p>
              </div>

              {selectedReport.rejectionReason && (
                <div className="detail-section">
                  <label>Rejection Reason</label>
                  <p className="rejection-reason">{selectedReport.rejectionReason}</p>
                </div>
              )}

              {!selectedReport.validated && selectedReport.status !== 'rejected' && (
                <div className="detail-actions">
                  <button
                    className="btn-validate"
                    onClick={() => handleValidate(selectedReport.id)}
                  >
                    <CheckCircle size={18} />
                    Validate Report
                  </button>
                  <button
                    className="btn-reject"
                    onClick={() => handleReject(selectedReport.id)}
                  >
                    <XCircle size={18} />
                    Reject Report
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsManagement;

