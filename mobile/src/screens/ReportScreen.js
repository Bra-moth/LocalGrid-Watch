import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { submitReport, REPORT_TYPES, REPORT_PRIORITIES } from '../services/reportService';

export default function ReportScreen({ navigation }) {
  const [reportType, setReportType] = useState(null);
  const [priority, setPriority] = useState(REPORT_PRIORITIES.MEDIUM);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!reportType) {
      Alert.alert('Required Field', 'Please select a report type');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Required Field', 'Please provide a description');
      return;
    }

    setSubmitting(true);

    try {
      const result = await submitReport({
        type: reportType,
        priority,
        description: description.trim(),
        location: location.trim() || null,
        anonymous: true, // Always anonymous
      });

      if (result.success) {
        Alert.alert(
          'Report Submitted',
          'Your report has been submitted anonymously. Thank you for helping keep the community safe.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Reset form
                setReportType(null);
                setPriority(REPORT_PRIORITIES.MEDIUM);
                setDescription('');
                setLocation('');
                navigation.goBack();
              },
            },
          ]
        );
      } else {
        throw new Error(result.error || 'Failed to submit report');
      }
    } catch (error) {
      console.error('Error submitting report:', error);
      Alert.alert('Error', 'Failed to submit report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const reportTypes = Object.values(REPORT_TYPES);
  const priorities = Object.values(REPORT_PRIORITIES);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Icon name="security" size={48} color="#1a237e" />
        <Text style={styles.headerTitle}>Anonymous Reporting</Text>
        <Text style={styles.headerSubtitle}>
          Your report is completely anonymous. No personal information is collected or stored.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Report Type *</Text>
        <View style={styles.optionsContainer}>
          {reportTypes.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.optionButton,
                reportType === type && styles.optionButtonActive,
              ]}
              onPress={() => setReportType(type)}
            >
              <Icon
                name={
                  type === REPORT_TYPES.ILLEGAL_CONNECTION
                    ? 'power'
                    : type === REPORT_TYPES.METER_TAMPERING
                    ? 'build'
                    : type === REPORT_TYPES.INFRASTRUCTURE_DAMAGE
                    ? 'warning'
                    : type === REPORT_TYPES.SAFETY_HAZARD
                    ? 'dangerous'
                    : 'info'
                }
                size={24}
                color={reportType === type ? '#fff' : '#1a237e'}
              />
              <Text
                style={[
                  styles.optionText,
                  reportType === type && styles.optionTextActive,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Priority Level</Text>
        <View style={styles.priorityContainer}>
          {priorities.map((p) => (
            <TouchableOpacity
              key={p}
              style={[
                styles.priorityButton,
                priority === p && styles.priorityButtonActive,
              ]}
              onPress={() => setPriority(p)}
            >
              <Text
                style={[
                  styles.priorityText,
                  priority === p && styles.priorityTextActive,
                ]}
              >
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={styles.textArea}
          multiline
          numberOfLines={6}
          placeholder="Provide details about the issue (location, time, description)..."
          value={description}
          onChangeText={setDescription}
          textAlignVertical="top"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Location (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Street name, area, landmark"
          value={location}
          onChangeText={setLocation}
        />
        <Text style={styles.hint}>
          Your approximate location will be automatically captured if you allow location access
        </Text>
      </View>

      <View style={styles.section}>
        <TouchableOpacity
          style={[styles.submitButton, submitting && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Icon name="send" size={20} color="#fff" />
              <Text style={styles.submitButtonText}>Submit Report</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Icon name="lock" size={16} color="#666" />
        <Text style={styles.footerText}>
          All reports are anonymous and secure. Your privacy is protected.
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
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    opacity: 0.9,
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  optionsContainer: {
    gap: 10,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    gap: 15,
  },
  optionButtonActive: {
    backgroundColor: '#1a237e',
    borderColor: '#1a237e',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  optionTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: '#1a237e',
    borderColor: '#1a237e',
  },
  priorityText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  priorityTextActive: {
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    minHeight: 120,
  },
  hint: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    fontStyle: 'italic',
  },
  submitButton: {
    backgroundColor: '#1a237e',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 10,
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
});

