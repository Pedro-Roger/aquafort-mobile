import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SyncStatusBar } from '../../components/SyncStatusBar';
import { usePondsCache } from '../../hooks/usePondsCache';
import { useUsersCache } from '../../hooks/useUsersCache';
import { useSync } from '../../hooks/useSync';
import { listLocalMortality, type LocalMortalityRecord } from '../../services/mortality.service';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Nav = NativeStackNavigationProp<RootStackParamList, 'MortalityForm'>;

const STATUS_LABEL: Record<LocalMortalityRecord['status'], string> = {
  pending: 'Pendente',
  synced: 'Sincronizado',
  error: 'Erro',
};

export function MortalityListScreen() {
  const navigation = useNavigation<Nav>();
  const { ponds } = usePondsCache();
  const { users } = useUsersCache();
  const { syncNow, isSyncing } = useSync();
  const [records, setRecords] = useState<LocalMortalityRecord[]>([]);

  const load = useCallback(() => {
    listLocalMortality().then(setRecords).catch(() => setRecords([]));
  }, []);

  // Reload when coming back from the form, so the new record shows at once.
  useFocusEffect(load);

  const handleRefresh = useCallback(async () => {
    await syncNow();
    load();
  }, [syncNow, load]);

  const renderItem = useCallback(
    ({ item }: { item: LocalMortalityRecord }) => {
      const pond = ponds.find((p) => p.id === item.pondId);
      const resp = users.find((u) => u.id === item.responsibleId);
      return (
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.pond}>{pond?.code ?? '—'}</Text>
            <Text style={[styles.status, item.status === 'error' && styles.statusError]}>
              {STATUS_LABEL[item.status] ?? item.status}
            </Text>
          </View>
          <Text style={styles.quantity}>{item.quantity.toLocaleString('pt-BR')} mortos</Text>
          <Text style={styles.meta}>
            {new Date(item.recordedAt).toLocaleString('pt-BR')}
            {resp ? ` · ${resp.name}` : ''}
          </Text>
          {(item.cause || item.observation) && (
            <Text style={styles.meta}>{[item.cause, item.observation].filter(Boolean).join(' — ')}</Text>
          )}
        </View>
      );
    },
    [ponds, users],
  );

  return (
    <View style={styles.container}>
      <SyncStatusBar />
      <FlatList
        data={records}
        keyExtractor={(item) => item.clientId}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={isSyncing} onRefresh={handleRefresh} tintColor="#0ea5e9" />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nenhuma mortalidade registrada neste aparelho</Text>
          </View>
        }
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('MortalityForm', undefined)}
        accessibilityLabel="Registrar mortalidade"
      >
        <Text style={styles.fabLabel}>Registrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  list: { padding: 16, paddingBottom: 100 },
  card: { backgroundColor: '#1e293b', borderRadius: 10, padding: 16, marginVertical: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pond: { color: '#0ea5e9', fontSize: 13, fontWeight: '700', textTransform: 'uppercase' },
  status: { color: '#94a3b8', fontSize: 12, fontWeight: '600' },
  statusError: { color: '#ef4444' },
  quantity: { color: '#ffffff', fontSize: 20, fontWeight: '800', marginTop: 6 },
  meta: { color: '#94a3b8', fontSize: 12, marginTop: 4 },
  emptyState: { alignItems: 'center', paddingTop: 64, paddingHorizontal: 32 },
  emptyTitle: { color: '#64748b', fontSize: 15, textAlign: 'center' },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    paddingHorizontal: 20,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0ea5e9',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  fabLabel: { color: '#ffffff', fontSize: 16, fontWeight: '800' },
});
