import React from 'react';
import { Settings as SettingsIcon, Bell, Database, Shield } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  return (
    <div className="settings">
      <div className="settings-header">
        <SettingsIcon size={32} color="#1a237e" />
        <h1>Settings</h1>
      </div>

      <div className="settings-sections">
        <div className="settings-section">
          <div className="section-header">
            <Bell size={20} color="#666" />
            <h2>Notifications</h2>
          </div>
          <div className="settings-content">
            <div className="setting-item">
              <div className="setting-info">
                <h3>Email Notifications</h3>
                <p>Receive email alerts for new reports and system updates</p>
              </div>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <h3>Push Notifications</h3>
                <p>Get real-time push notifications for critical alerts</p>
              </div>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <div className="section-header">
            <Database size={20} color="#666" />
            <h2>Data Management</h2>
          </div>
          <div className="settings-content">
            <div className="setting-item">
              <div className="setting-info">
                <h3>Auto-Archive Reports</h3>
                <p>Automatically archive reports older than 90 days</p>
              </div>
              <label className="toggle">
                <input type="checkbox" />
                <span className="slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <h3>Data Export</h3>
                <p>Export analytics and report data</p>
              </div>
              <button className="btn-secondary">Export Data</button>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <div className="section-header">
            <Shield size={20} color="#666" />
            <h2>Security</h2>
          </div>
          <div className="settings-content">
            <div className="setting-item">
              <div className="setting-info">
                <h3>Two-Factor Authentication</h3>
                <p>Add an extra layer of security to your account</p>
              </div>
              <button className="btn-secondary">Enable 2FA</button>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <h3>Session Timeout</h3>
                <p>Automatically log out after 30 minutes of inactivity</p>
              </div>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <div className="section-header">
            <h2>System Information</h2>
          </div>
          <div className="settings-content">
            <div className="info-item">
              <span className="info-label">Version</span>
              <span className="info-value">1.0.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Last Updated</span>
              <span className="info-value">November 15, 2025</span>
            </div>
            <div className="info-item">
              <span className="info-label">Team</span>
              <span className="info-value">NEMISA Discothon 2025</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

