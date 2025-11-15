import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getLoadReductionAlerts, getAllFeeders, getFeederInfo } from '../services/feederService';

export default function AlertsScreen({ navigation, route }) {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFeeder, setSelectedFeeder] = useState(null);
  const [feeders] = useState(getAllFeeders());

  useEffect(() => {
    loadAlerts();
  }, [selectedFeeder]);

  // Handle navigation params
  useEffect(() => {
    if (route.params?.alert) {
      navigation.navigate('AlertDetail', { alert: route.params.alert });
    }
  }, [route.params]);

  const loadAlerts = async () => {
    try {
      const alertsData = await getLoadReductionAlerts(selectedFeeder);
      setAlerts(alertsData);
    } catch (error) {
      console.error('Error loading alerts:', error);
      Alert.alert('Error', 'Failed to load alerts. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadAlerts();
  };

  const formatDate = (date) => {
    if (!date) return 'Unknown';
    const d = date.toDate ? date.toDate() : new Date(date);
    return d.toLocaleDateString('en-ZA', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusInfo = (alert) => {
    const now = new Date();
    const start = alert.startTime?.toDate();
    const end = alert.endTime?.toDate();
    
    if (start && end && now >= start && now <= end) {
      return { status: 'Active', color: '#f44336', icon: 'error' };
    } else if (start && now < start) {
      return { status: 'Upcoming', color: '#ff9800', icon: 'schedule' };
    }
    return { status: 'Past', color: '#9e9e9e', icon: 'check-circle' };
  };

  const renderAlertItem = ({ item }) => {
    const statusInfo = getStatusInfo(item);
    const feederInfo = item.feederId ? getFeederInfo(item.feederId) : null;

    return (
      <TouchableOpacity
        style={styles.alertCard}
        onPress={() => navigation.navigate('AlertDetail', { alert: item })}
      >
        <View style={styles.alertHeader}>
          <View style={[styles.statusBadge, { backgroundColor: statusInfo.color }]}>
            <Icon name={statusInfo.icon} size={16} color="#fff" />
            <Text style={styles.statusText}>{statusInfo.status}</Text>
          </View>
          {feederInfo && (
            <Text style={styles.feederTag}>{feederInfo.name}</Text>
          )}
        </View>
        
        <Text style={styles.alertTitle}>{item.title || 'Load Reduction Alert'}</Text>
        
        <View style={styles.timeContainer}>
          <Icon name="schedule" size={16} color="#666" />
          <Text style={styles.alertTime}>
            {formatDate(item.startTime)} - {formatDate(item.endTime)}
          </Text>
        </View>

        {item.description && (
          <Text style={styles.alertDescription} numberOfLines={2}>
            {item.description}
          </Text>
        )}

        <View style={styles.alertFooter}>
          <Icon name="arrow-forward" size={20} color="#1a237e" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Filter by Feeder:</Text>
        <FlatList
          horizontal
          data={[{ id: null, name: 'All Feeders' }, ...feeders]}
          keyExtractor={(item) => item.id || 'all'}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedFeeder === item.id && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFeeder(item.id)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedFeeder === item.id && styles.filterChipTextActive,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {loading && alerts.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.loadingText}>Loading alerts...</Text>
        </View>
      ) : alerts.length === 0 ? (
        <View style={styles.centerContainer}>
          <Icon name="notifications-off" size={64} color="#ccc" />
          <Text style={styles.emptyText}>No alerts found</Text>
          <Text style={styles.emptySubtext}>
            {selectedFeeder ? 'Try selecting a different feeder' : 'Check back later for updates'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={alerts}
          renderItem={renderAlertItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  filterContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  filterChipActive: {
    backgroundColor: '#1a237e',
  },
  filterChipText: {
    fontSize: 14,
    color: '#666',
  },
  filterChipTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  listContent: {
    padding: 15,
  },
  alertCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  feederTag: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  alertTime: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  alertDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  alertFooter: {
    alignItems: 'flex-end',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
});

