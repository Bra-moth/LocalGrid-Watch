import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { getDb } from './firebase';

// Alerts API
export const getAlerts = async (filters = {}) => {
  try {
    const db = getDb();
    let q = query(collection(db, 'alerts'), orderBy('startTime', 'desc'));

    if (filters.feederId) {
      q = query(q, where('feederId', '==', filters.feederId));
    }

    if (filters.status) {
      const now = Timestamp.now();
      if (filters.status === 'active') {
        q = query(q, where('startTime', '<=', now), where('endTime', '>=', now));
      } else if (filters.status === 'upcoming') {
        q = query(q, where('startTime', '>', now));
      }
    }

    if (filters.limit) {
      q = query(q, limit(filters.limit));
    }

    const querySnapshot = await getDocs(q);
    const alerts = [];
    querySnapshot.forEach((doc) => {
      alerts.push({ id: doc.id, ...doc.data() });
    });
    return alerts;
  } catch (error) {
    console.error('Error fetching alerts:', error);
    throw error;
  }
};

export const createAlert = async (alertData) => {
  try {
    const db = getDb();
    const alert = {
      ...alertData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    const docRef = await addDoc(collection(db, 'alerts'), alert);
    return { id: docRef.id, ...alert };
  } catch (error) {
    console.error('Error creating alert:', error);
    throw error;
  }
};

export const updateAlert = async (alertId, updates) => {
  try {
    const db = getDb();
    const alertRef = doc(db, 'alerts', alertId);
    await updateDoc(alertRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating alert:', error);
    throw error;
  }
};

export const deleteAlert = async (alertId) => {
  try {
    const db = getDb();
    await deleteDoc(doc(db, 'alerts', alertId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting alert:', error);
    throw error;
  }
};

// Reports API
export const getReports = async (filters = {}) => {
  try {
    const db = getDb();
    let q = query(collection(db, 'reports'), orderBy('timestamp', 'desc'));

    if (filters.status) {
      q = query(q, where('status', '==', filters.status));
    }

    if (filters.type) {
      q = query(q, where('type', '==', filters.type));
    }

    if (filters.validated !== undefined) {
      q = query(q, where('validated', '==', filters.validated));
    }

    if (filters.limit) {
      q = query(q, limit(filters.limit));
    }

    const querySnapshot = await getDocs(q);
    const reports = [];
    querySnapshot.forEach((doc) => {
      reports.push({ id: doc.id, ...doc.data() });
    });
    return reports;
  } catch (error) {
    console.error('Error fetching reports:', error);
    throw error;
  }
};

export const updateReport = async (reportId, updates) => {
  try {
    const db = getDb();
    const reportRef = doc(db, 'reports', reportId);
    await updateDoc(reportRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating report:', error);
    throw error;
  }
};

export const validateReport = async (reportId) => {
  return updateReport(reportId, { validated: true, status: 'validated' });
};

export const rejectReport = async (reportId, reason) => {
  return updateReport(reportId, {
    validated: false,
    status: 'rejected',
    rejectionReason: reason,
  });
};

// Analytics API
export const getAnalyticsData = async (timeRange = '7d') => {
  try {
    const db = getDb();
    const now = Timestamp.now();
    const daysAgo = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);
    const startTimestamp = Timestamp.fromDate(startDate);

    // Get reports count
    const reportsQuery = query(
      collection(db, 'reports'),
      where('timestamp', '>=', startTimestamp)
    );
    const reportsSnapshot = await getDocs(reportsQuery);
    const reportsCount = reportsSnapshot.size;

    // Get alerts count
    const alertsQuery = query(
      collection(db, 'alerts'),
      where('createdAt', '>=', startTimestamp)
    );
    const alertsSnapshot = await getDocs(alertsQuery);
    const alertsCount = alertsSnapshot.size;

    // Get validated reports
    const validatedQuery = query(
      collection(db, 'reports'),
      where('validated', '==', true),
      where('timestamp', '>=', startTimestamp)
    );
    const validatedSnapshot = await getDocs(validatedQuery);
    const validatedCount = validatedSnapshot.size;

    // Get reports by type
    const reportsByType = {};
    reportsSnapshot.forEach((doc) => {
      const data = doc.data();
      const type = data.type || 'Other';
      reportsByType[type] = (reportsByType[type] || 0) + 1;
    });

    return {
      reportsCount,
      alertsCount,
      validatedCount,
      reportsByType,
      validationRate: reportsCount > 0 ? (validatedCount / reportsCount) * 100 : 0,
    };
  } catch (error) {
    console.error('Error fetching analytics:', error);
    throw error;
  }
};

