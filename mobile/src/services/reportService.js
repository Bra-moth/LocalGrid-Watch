import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getDb } from './firebase';
import * as Location from 'expo-location';

export const submitReport = async (reportData) => {
  try {
    const db = getDb();
    
    // Get location if available
    let location = null;
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        location = {
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        };
      }
    } catch (error) {
      console.warn('Could not get location:', error);
    }

    const report = {
      ...reportData,
      location,
      timestamp: serverTimestamp(),
      status: 'pending',
      validated: false,
      // Anonymous - no user ID stored
    };

    const docRef = await addDoc(collection(db, 'reports'), report);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error submitting report:', error);
    return { success: false, error: error.message };
  }
};

export const REPORT_TYPES = {
  ILLEGAL_CONNECTION: 'Illegal Connection',
  METER_TAMPERING: 'Meter Tampering',
  INFRASTRUCTURE_DAMAGE: 'Infrastructure Damage',
  SAFETY_HAZARD: 'Safety Hazard',
  OTHER: 'Other',
};

export const REPORT_PRIORITIES = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical',
};

