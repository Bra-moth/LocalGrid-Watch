import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function EducationScreen() {
  const topics = [
    {
      id: 1,
      title: 'What is Load Reduction?',
      icon: 'info',
      content: `Load reduction is different from national load shedding. It occurs when local infrastructure (transformers, cables, meters) becomes overloaded due to illegal connections or meter tampering in specific areas.

When too many illegal connections are made to a single transformer, it can't handle the load and must be shut down to prevent damage. This affects everyone in that feeder zone, even those with legal connections.`,
    },
    {
      id: 2,
      title: 'Why Does It Happen?',
      icon: 'warning',
      content: `Load reduction happens because:

1. Illegal Connections: Unauthorized connections bypass meters and overload transformers
2. Meter Tampering: Modified meters draw more power than infrastructure can handle
3. Infrastructure Damage: Overloading causes transformers and cables to fail
4. Safety Hazards: Overloaded systems create fire and electrocution risks

These issues are localized to specific feeder zones, not the entire national grid.`,
    },
    {
      id: 3,
      title: 'The Smart Meter Solution',
      icon: 'lightbulb',
      content: `Smart meters are the permanent solution to load reduction:

✓ Real-time Monitoring: Detect illegal connections immediately
✓ Remote Management: Control power supply without physical access
✓ Accurate Billing: Ensure everyone pays for the power they use
✓ Safety Protection: Automatically prevent dangerous overloads
✓ Fair Distribution: Ensure legal customers aren't affected by illegal connections

Eskom is rolling out smart meters to affected areas. Once installed, load reduction should become unnecessary.`,
    },
    {
      id: 4,
      title: 'How You Can Help',
      icon: 'people',
      content: `You can help solve this problem:

1. Report Issues: Use the anonymous reporting tool to report illegal connections and infrastructure damage
2. Don't Tamper: Never tamper with your meter or make illegal connections
3. Stay Informed: Use this app to stay updated on load reduction schedules
4. Support Smart Meters: Encourage community acceptance of smart meter rollout
5. Spread Awareness: Help others understand the difference between load shedding and load reduction

Together, we can work towards a permanent solution.`,
    },
    {
      id: 5,
      title: 'Understanding Your Feeder',
      icon: 'location-on',
      content: `Your feeder zone is a specific area served by a local transformer. When load reduction is announced for your feeder, it means:

- The transformer serving your area is at risk
- Illegal connections or meter tampering have been detected
- Power will be reduced to protect infrastructure
- This is temporary until the issue is resolved

Knowing your feeder helps you understand when and why load reduction affects you.`,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Icon name="school" size={48} color="#1a237e" />
        <Text style={styles.headerTitle}>Learn About Load Reduction</Text>
        <Text style={styles.headerSubtitle}>
          Understand the problem and the solution
        </Text>
      </View>

      {topics.map((topic) => (
        <View key={topic.id} style={styles.topicCard}>
          <View style={styles.topicHeader}>
            <View style={styles.iconContainer}>
              <Icon name={topic.icon} size={24} color="#1a237e" />
            </View>
            <Text style={styles.topicTitle}>{topic.title}</Text>
          </View>
          <Text style={styles.topicContent}>{topic.content}</Text>
        </View>
      ))}

      <View style={styles.footer}>
        <Icon name="info" size={20} color="#666" />
        <Text style={styles.footerText}>
          For more information, visit Eskom's official website or contact your local municipality.
        </Text>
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
    padding: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 15,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 8,
    opacity: 0.9,
    textAlign: 'center',
  },
  topicCard: {
    backgroundColor: '#fff',
    margin: 15,
    marginBottom: 0,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e3f2fd',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  topicTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  topicContent: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    margin: 20,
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

