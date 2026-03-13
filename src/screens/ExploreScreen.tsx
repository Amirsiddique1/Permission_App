import React from 'react';
import {View, Text, TouchableOpacity, ScrollView, StyleSheet} from 'react-native';
import {useAppStore} from '../store/appStore';

const FILTERS = ['all', 'popular', 'new'];
const SORTS = ['trending', 'recent', 'top'];

const ITEMS = [
  {id: '1', title: 'Decentralized Identity', category: 'Web3'},
  {id: '2', title: 'AI Permission Layers', category: 'AI'},
  {id: '3', title: 'Data Ownership Models', category: 'Privacy'},
  {id: '4', title: 'Zero-Knowledge Proofs', category: 'Crypto'},
  {id: '5', title: 'Token Gating UX', category: 'Design'},
  {id: '6', title: 'Consent Management', category: 'Legal'},
];

export default function ExploreScreen() {
  const {exploreFilter, exploreSort, setExploreFilter, setExploreSort} = useAppStore();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Explore</Text>
      <Text style={styles.label}>Filter</Text>
      <View style={styles.row}>
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.chip, exploreFilter === f && styles.chipActive]}
            onPress={() => setExploreFilter(f)}>
            <Text style={[styles.chipText, exploreFilter === f && styles.chipTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.label}>Sort</Text>
      <View style={styles.row}>
        {SORTS.map(s => (
          <TouchableOpacity
            key={s}
            style={[styles.chip, exploreSort === s && styles.chipActive]}
            onPress={() => setExploreSort(s)}>
            <Text style={[styles.chipText, exploreSort === s && styles.chipTextActive]}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.list}>
        {ITEMS.map(item => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardCategory}>{item.category}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#0f0f0f', padding: 20},
  heading: {fontSize: 28, fontWeight: '700', color: '#fff', marginTop: 16, marginBottom: 20},
  label: {fontSize: 12, color: '#888', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1},
  row: {flexDirection: 'row', gap: 8, marginBottom: 20},
  chip: {paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#1e1e1e', borderWidth: 1, borderColor: '#333'},
  chipActive: {backgroundColor: '#6c47ff', borderColor: '#6c47ff'},
  chipText: {color: '#888', fontSize: 14},
  chipTextActive: {color: '#fff'},
  list: {gap: 12, paddingBottom: 40},
  card: {backgroundColor: '#1a1a1a', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#2a2a2a'},
  cardCategory: {fontSize: 11, color: '#6c47ff', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1},
  cardTitle: {fontSize: 16, color: '#fff', fontWeight: '600'},
});
