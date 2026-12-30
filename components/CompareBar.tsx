import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/format';

interface Props {
  rooms: Homestay[];
  onChoose: (room: Homestay) => void;
  onClear: () => void;
}

export default function CompareBar({ rooms, onChoose, onClear }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: space.md + insets.bottom }]}>
      <View style={styles.row}>
        {rooms.map((r) => (
          <View key={r.id} style={styles.col}>
            <Text style={styles.name}>{r.name}</Text>
            <Text>Giá: {formatPrice(r.price)}</Text>
            <Text>Cách Trường: {distanceKm(r, SCHOOL).toFixed(1)} km</Text>
            <Text>Khu vực: {r.area}</Text>
            <Pressable style={styles.button} onPress={() => onChoose(r)}>
              <Text style={styles.buttonText}>Chốt phòng này</Text>
            </Pressable>
          </View>
        ))}
      </View>
      <Pressable onPress={onClear}>
        <Text style={styles.clear}>Bỏ chọn</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: colors.card, padding: space.md, gap: space.md, borderRadius: radius.card },
  row: { flexDirection: 'row', gap: space.md },
  col: { flex: 1, gap: 4 },
  name: { fontSize: 16, fontWeight: '700' },
  button: { backgroundColor: colors.brand, padding: space.sm, borderRadius: radius.pill, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
  clear: { textAlign: 'center', color: colors.accent },
});
