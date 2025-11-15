import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Calendar, MapPin } from 'lucide-react';
import { getAlerts, createAlert, updateAlert, deleteAlert } from '../services/api';
import './AlertsManagement.css';

const AlertsManagement = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAlert, setEditingAlert] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    feederId: '',
    startTime: '',
    endTime: '',
  });

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      setLoading(true);
      const data = await getAlerts();
      setAlerts(data);
    } catch (error) {
      console.error('Error loading alerts:', error);
      alert('Failed to load alerts');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const alertData = {
        ...formData,
        startTime: new Date(formData.startTime),
        endTime: new Date(formData.endTime),
      };

      if (editingAlert) {
        await updateAlert(editingAlert.id, alertData);
      } else {
        await createAlert(alertData);
      }

      setShowModal(false);
      setEditingAlert(null);
      setFormData({
        title: '',
        description: '',
        feederId: '',
        startTime: '',
        endTime: '',
      });
      loadAlerts();
    } catch (error) {
      console.error('Error saving alert:', error);
      alert('Failed to save alert');
    }
  };

  const handleDelete = async (alertId) => {
    if (!confirm('Are you sure you want to delete this alert?')) return;

    try {
      await deleteAlert(alertId);
      loadAlerts();
    } catch (error) {
      console.error('Error deleting alert:', error);
      alert('Failed to delete alert');
    }
  };

  const handleEdit = (alert) => {
    setEditingAlert(alert);
    setFormData({
      title: alert.title || '',
      description: alert.description || '',
      feederId: alert.feederId || '',
      startTime: alert.startTime?.toDate().toISOString().slice(0, 16) || '',
      endTime: alert.endTime?.toDate().toISOString().slice(0, 16) || '',
    });
    setShowModal(true);
  };

  const formatDate = (date) => {
    if (!date) return 'Unknown';
    const d = date.toDate ? date.toDate() : new Date(date);
    return d.toLocaleString('en-ZA', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatus = (alert) => {
    const now = new Date();
    const start = alert.startTime?.toDate();
    const end = alert.endTime?.toDate();

    if (start && end && now >= start && now <= end) {
      return { label: 'Active', color: '#f44336' };
    } else if (start && now < start) {
      return { label: 'Upcoming', color: '#ff9800' };
    }
    return { label: 'Past', color: '#9e9e9e' };
  };

  if (loading) {
    return <div className="loading">Loading alerts...</div>;
  }

  return (
    <div className="alerts-management">
      <div className="page-header">
        <h1>Alerts Management</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          Create Alert
        </button>
      </div>

      <div className="alerts-table-container">
        <table className="alerts-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Feeder</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {alerts.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-table">
                  No alerts found. Create your first alert!
                </td>
              </tr>
            ) : (
              alerts.map((alert) => {
                const status = getStatus(alert);
                return (
                  <tr key={alert.id}>
                    <td>
                      <strong>{alert.title || 'Untitled Alert'}</strong>
                      {alert.description && (
                        <p className="table-description">{alert.description}</p>
                      )}
                    </td>
                    <td>
                      <span className="feeder-badge">{alert.feederId || 'N/A'}</span>
                    </td>
                    <td>
                      <div className="table-time">
                        <Calendar size={14} />
                        {formatDate(alert.startTime)}
                      </div>
                    </td>
                    <td>
                      <div className="table-time">
                        <Calendar size={14} />
                        {formatDate(alert.endTime)}
                      </div>
                    </td>
                    <td>
                      <span
                        className="status-badge"
                        style={{ backgroundColor: status.color }}
                      >
                        {status.label}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn-icon"
                          onClick={() => handleEdit(alert)}
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          className="btn-icon btn-danger"
                          onClick={() => handleDelete(alert.id)}
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingAlert ? 'Edit Alert' : 'Create New Alert'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows="4"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Feeder ID</label>
                  <input
                    type="text"
                    value={formData.feederId}
                    onChange={(e) =>
                      setFormData({ ...formData, feederId: e.target.value })
                    }
                    placeholder="e.g., GP001"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Start Time *</label>
                  <input
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({ ...formData, startTime: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>End Time *</label>
                  <input
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData({ ...formData, endTime: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowModal(false);
                    setEditingAlert(null);
                    setFormData({
                      title: '',
                      description: '',
                      feederId: '',
                      startTime: '',
                      endTime: '',
                    });
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingAlert ? 'Update' : 'Create'} Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertsManagement;

