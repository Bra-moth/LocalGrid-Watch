import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { getDb } from './firebase';
import * as Location from 'expo-location';

// Feeder zones data - This would ideally come from Firebase or an API
const FEEDER_ZONES = {
  'GP001': { name: 'Gauteng Zone 1', province: 'Gauteng', areas: ['Soweto', 'Alexandra'] },
  'LP001': { name: 'Limpopo Zone 1', province: 'Limpopo', areas: ['Polokwane'] },
  'MP001': { name: 'Mpumalanga Zone 1', province: 'Mpumalanga', areas: ['Nelspruit'] },
  'KZN001': { name: 'KZN Zone 1', province: 'KwaZulu-Natal', areas: ['Durban'] },
};

export const getFeederByLocation = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return null;
    }

    const location = await Location.getCurrentPositionAsync({});
    // In a real app, you'd use the coordinates to determine the feeder zone
    // For now, return a default or use a geocoding service
    return 'GP001'; // Default feeder
  } catch (error) {
    console.error('Error getting location:', error);
    return null;
  }
};

export const getLoadReductionAlerts = async (feederId = null) => {
  try {
    const db = getDb();
    let q = query(
      collection(db, 'alerts'),
      orderBy('startTime', 'desc'),
      limit(50)
    );

    if (feederId) {
      q = query(
        collection(db, 'alerts'),
        where('feederId', '==', feederId),
        orderBy('startTime', 'desc'),
        limit(50)
      );
    }

    const querySnapshot = await getDocs(q);
    const alerts = [];
    
    querySnapshot.forEach((doc) => {
      alerts.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return alerts;
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return [];
  }
};

export const getFeederInfo = (feederId) => {
  return FEEDER_ZONES[feederId] || { name: 'Unknown Zone', province: 'Unknown', areas: [] };
};

export const getAllFeeders = () => {
  return Object.keys(FEEDER_ZONES).map(id => ({
    id,
    ...FEEDER_ZONES[id],
  }));
};

