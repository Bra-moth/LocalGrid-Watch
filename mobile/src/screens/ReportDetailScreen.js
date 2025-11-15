import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ReportDetailScreen({ route }) {
  const { alert, report } = route.params || {};

  if (alert) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Icon name="notifications" size={48} color="#1a237e" />
          <Text style={styles.title}>{alert.title || 'Load Reduction Alert'}</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Schedule</Text>
            <View style={styles.infoRow}>
              <Icon name="schedule" size={20} color="#666" />
              <View style={styles.infoContent}>
                <Text style={styles.label}>Start Time</Text>
                <Text style={styles.value}>
                  {alert.startTime?.toDate().toLocaleString('en-ZA') || 'Not specified'}
                </Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Icon name="schedule" size={20} color="#666" />
              <View style={styles.infoContent}>
                <Text style={styles.label}>End Time</Text>
                <Text style={styles.value}>
                  {alert.endTime?.toDate().toLocaleString('en-ZA') || 'Not specified'}
                </Text>
              </View>
            </View>
          </View>

          {alert.feederId && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Feeder Information</Text>
              <View style={styles.infoRow}>
                <Icon name="location-on" size={20} color="#666" />
                <View style={styles.infoContent}>
                  <Text style={styles.label}>Feeder ID</Text>
                  <Text style={styles.value}>{alert.feederId}</Text>
                </View>
              </View>
            </View>
          )}

          {alert.description && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{alert.description}</Text>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What to Do</Text>
            <View style={styles.tipItem}>
              <Icon name="check-circle" size={20} color="#4caf50" />
              <Text style={styles.tipText}>Plan your activities around the schedule</Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="check-circle" size={20} color="#4caf50" />
              <Text style={styles.tipText}>Charge essential devices before the start time</Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="check-circle" size={20} color="#4caf50" />
              <Text style={styles.tipText}>Report any illegal connections you notice</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    );
  }

  if (report) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Icon name="report-problem" size={48} color="#1a237e" />
          <Text style={styles.title}>Report Details</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Report Information</Text>
            <View style={styles.infoRow}>
              <Icon name="category" size={20} color="#666" />
              <View style={styles.infoContent}>
                <Text style={styles.label}>Type</Text>
                <Text style={styles.value}>{report.type || 'Not specified'}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Icon name="flag" size={20} color="#666" />
              <View style={styles.infoContent}>
                <Text style={styles.label}>Priority</Text>
                <Text style={styles.value}>{report.priority || 'Not specified'}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Icon name="schedule" size={20} color="#666" />
              <View style={styles.infoContent}>
                <Text style={styles.label}>Submitted</Text>
                <Text style={styles.value}>
                  {report.timestamp?.toDate().toLocaleString('en-ZA') || 'Not specified'}
                </Text>
              </View>
            </View>
          </View>

          {report.description && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{report.description}</Text>
            </View>
          )}

          {report.location && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Location</Text>
              <Text style={styles.description}>{report.location}</Text>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Status</Text>
            <View style={[
              styles.statusBadge,
              report.validated ? styles.statusValidated : styles.statusPending
            ]}>
              <Text style={styles.statusText}>
                {report.validated ? 'Validated' : 'Pending Review'}
              </Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Icon name="security" size={20} color="#666" />
            <Text style={styles.footerText}>
              This report was submitted anonymously. Thank you for helping keep the community safe.
            </Text>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <Text>No details available</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a237e',
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 15,
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12,
  },
  tipText: {
    fontSize: 15,
    color: '#666',
    flex: 1,
    lineHeight: 22,
  },
  statusBadge: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  statusValidated: {
    backgroundColor: '#e8f5e9',
  },
  statusPending: {
    backgroundColor: '#fff3e0',
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    gap: 10,
  },
  footerText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
    lineHeight: 18,
  },
});

