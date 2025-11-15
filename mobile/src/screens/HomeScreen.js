import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getLoadReductionAlerts, getFeederByLocation, getFeederInfo } from '../services/feederService';
import { scheduleNotification } from '../services/notifications';

export default function HomeScreen({ navigation }) {
  const [alerts, setAlerts] = useState([]);
  const [feederId, setFeederId] = useState(null);
  const [feederInfo, setFeederInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentFeeder = await getFeederByLocation();
      setFeederId(currentFeeder);
      
      if (currentFeeder) {
        const info = getFeederInfo(currentFeeder);
        setFeederInfo(info);
      }

      const recentAlerts = await getLoadReductionAlerts(currentFeeder);
      setAlerts(recentAlerts.slice(0, 3)); // Show only 3 most recent
      
      // Check for active alerts and notify
      const activeAlerts = recentAlerts.filter(alert => {
        const now = new Date();
        const start = alert.startTime?.toDate();
        const end = alert.endTime?.toDate();
        return start && end && now >= start && now <= end;
      });

      if (activeAlerts.length > 0) {
        activeAlerts.forEach(alert => {
          scheduleNotification(
            'Load Reduction Active',
            `Load reduction is currently active in your area until ${alert.endTime?.toDate().toLocaleTimeString()}`,
            { alertId: alert.id }
          );
        });
      }
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load alerts. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const formatDate = (date) => {
    if (!date) return 'Unknown';
    const d = date.toDate ? date.toDate() : new Date(date);
    return d.toLocaleDateString('en-ZA', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (alert) => {
    const now = new Date();
    const start = alert.startTime?.toDate();
    const end = alert.endTime?.toDate();
    
    if (start && end && now >= start && now <= end) {
      return '#f44336'; // Red - active
    } else if (start && now < start) {
      return '#ff9800'; // Orange - upcoming
    }
    return '#9e9e9e'; // Gray - past
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>LocalGrid Watch</Text>
        {feederInfo && (
          <View style={styles.feederInfo}>
            <Icon name="location-on" size={20} color="#1a237e" />
            <Text style={styles.feederText}>{feederInfo.name}</Text>
          </View>
        )}
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Alerts')}
        >
          <Icon name="notifications" size={32} color="#1a237e" />
          <Text style={styles.actionText}>View All Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Report')}
        >
          <Icon name="report-problem" size={32} color="#1a237e" />
          <Text style={styles.actionText}>Report Issue</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Alerts</Text>
        {loading ? (
          <Text style={styles.loadingText}>Loading alerts...</Text>
        ) : alerts.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="check-circle" size={48} color="#4caf50" />
            <Text style={styles.emptyText}>No active load reduction alerts</Text>
            <Text style={styles.emptySubtext}>Your area is currently stable</Text>
          </View>
        ) : (
          alerts.map((alert) => (
            <TouchableOpacity
              key={alert.id}
              style={styles.alertCard}
              onPress={() => navigation.navigate('Alerts', {
                screen: 'AlertDetail',
                params: { alert },
              })}
            >
              <View style={styles.alertHeader}>
                <View
                  style={[styles.statusIndicator, { backgroundColor: getStatusColor(alert) }]}
                />
                <Text style={styles.alertTitle}>{alert.title || 'Load Reduction Alert'}</Text>
              </View>
              <Text style={styles.alertTime}>
                {formatDate(alert.startTime)} - {formatDate(alert.endTime)}
              </Text>
              {alert.description && (
                <Text style={styles.alertDescription} numberOfLines={2}>
                  {alert.description}
                </Text>
              )}
            </TouchableOpacity>
          ))
        )}
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>About Load Reduction</Text>
        <Text style={styles.infoText}>
          Load reduction occurs when local infrastructure is overloaded due to illegal connections
          or meter tampering. This is different from national load shedding.
        </Text>
        <TouchableOpacity
          style={styles.learnMoreButton}
          onPress={() => navigation.navigate('Education')}
        >
          <Text style={styles.learnMoreText}>Learn More</Text>
          <Icon name="arrow-forward" size={20} color="#1a237e" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a237e',
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  feederInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  feederText: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 14,
  },
  quickActions: {
    flexDirection: 'row',
    padding: 15,
    gap: 15,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  emptyText: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  emptySubtext: {
    marginTop: 5,
    fontSize: 14,
    color: '#666',
  },
  alertCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  alertTime: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  alertDescription: {
    fontSize: 14,
    color: '#666',
  },
  infoSection: {
    margin: 15,
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    padding: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 15,
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  learnMoreText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a237e',
    marginRight: 5,
  },
});

