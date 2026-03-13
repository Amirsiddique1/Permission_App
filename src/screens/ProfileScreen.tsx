import React from 'react';
import {View, Text, Switch, ScrollView, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useAppStore} from '../store/appStore';
import {exportLogToFile} from '../agent/LogExporter';

export default function ProfileScreen() {
  const {preferences, setPreference, activityLog} = useAppStore();
const handleExport = async () => {
  const content = activityLog
    .map(e => `[${e.timestamp}] ${e.command} — ${e.status}${e.reason ? ` (${e.reason})` : ''}`)
    .join('\n');
  try {
    const path = await exportLogToFile(content || 'No activity yet.');
    Alert.alert('Exported', `Log saved to:\n${path}`);
  } catch (e: any) {
    Alert.alert('Export Failed', e.message);
  }
};
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Profile</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Dark Mode</Text>
          <Switch
            value={preferences.darkMode}
            onValueChange={v => setPreference('darkMode', v)}
            trackColor={{false: '#333', true: '#6c47ff'}}
            thumbColor="#fff"
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Notifications</Text>
          <Switch
            value={preferences.notifications}
            onValueChange={v => setPreference('notifications', v)}
            trackColor={{false: '#333', true: '#6c47ff'}}
            thumbColor="#fff"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agent Activity Log</Text>
        {activityLog.length === 0 ? (
          <Text style={styles.empty}>No activity yet. Try talking to the agent.</Text>
        ) : (
          activityLog.map(entry => (
            <View key={entry.id} style={styles.logEntry}>
              <View style={styles.logHeader}>
                <Text style={styles.logCommand}>{entry.command}</Text>
                <Text style={[styles.logStatus,
                  entry.status === 'executed' && styles.statusExecuted,
                  entry.status === 'rejected' && styles.statusRejected,
                  entry.status === 'pending' && styles.statusPending,
                ]}>{entry.status}</Text>
              </View>
              {entry.reason && <Text style={styles.logReason}>{entry.reason}</Text>}
              <Text style={styles.logTime}>{entry.timestamp}</Text>
            </View>
          ))
        )}
        <TouchableOpacity style={styles.exportBtn} onPress={handleExport}>
  <Text style={styles.exportText}>⬆ Export Log</Text>
</TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#0f0f0f', padding: 20},
  heading: {fontSize: 28, fontWeight: '700', color: '#fff', marginTop: 16, marginBottom: 20},
  section: {marginBottom: 32},
  sectionTitle: {fontSize: 12, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12},
  row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1a1a1a', padding: 16, borderRadius: 12, marginBottom: 8},
  rowLabel: {color: '#fff', fontSize: 16},
  empty: {color: '#555', fontSize: 14, fontStyle: 'italic'},
  logEntry: {backgroundColor: '#1a1a1a', borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: '#2a2a2a'},
  logHeader: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4},
  logCommand: {color: '#fff', fontWeight: '600', fontSize: 14},
  logStatus: {fontSize: 12, fontWeight: '600'},
  statusExecuted: {color: '#4ade80'},
  statusRejected: {color: '#f87171'},
  statusPending: {color: '#facc15'},
  logReason: {color: '#888', fontSize: 12, marginBottom: 4},
  logTime: {color: '#555', fontSize: 11},
  exportBtn: {
  backgroundColor: '#1a1a2e',
  borderWidth: 1,
  borderColor: '#6c47ff',
  padding: 14,
  borderRadius: 12,
  alignItems: 'center',
  marginTop: 12,
},
exportText: {color: '#6c47ff', fontWeight: '600', fontSize: 14},
});
