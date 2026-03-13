import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useAppStore} from '../store/appStore';

export default function HomeScreen() {
  const setFlyoutOpen = useAppStore(s => s.setFlyoutOpen);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PermissionApp</Text>
      <Text style={styles.subtitle}>
        Your AI-powered app navigator. Ask the agent anything.
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => setFlyoutOpen(true)}>
        <Text style={styles.buttonText}>✦ Open Agent</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f0f0f', padding: 24},
  title: {fontSize: 32, fontWeight: '700', color: '#ffffff', marginBottom: 12},
  subtitle: {fontSize: 16, color: '#888', textAlign: 'center', marginBottom: 40, lineHeight: 24},
  button: {backgroundColor: '#6c47ff', paddingHorizontal: 32, paddingVertical: 14, borderRadius: 30},
  buttonText: {color: '#fff', fontSize: 16, fontWeight: '600'},
});
