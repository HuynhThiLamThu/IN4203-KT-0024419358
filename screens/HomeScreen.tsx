import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import CompareBar from '../components/CompareBar';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type Sort = 'default' | 'price' | 'near';

export default function HomeScreen({ navigation }: Props) {
  const [items, setItems] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>('default');
  const [onlyFav, setOnlyFav] = useState(false);
  const [comparing, setComparing] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  // [] : chỉ tải một lần khi mở màn hình
  useEffect(() => {
    fetchHomestays()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  const toggleFavorite = (id: string) =>
    setFavorites((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));

  // tối đa 2 phòng; chạm lại để bỏ chọn
  const toggleSelected = (id: string) =>
    setSelected((old) => {
      if (old.includes(id)) return old.filter((x) => x !== id);
      return old.length < 2 ? [...old, id] : old;
    });

  const toggleSort = (key: Sort) => setSort(sort === key ? 'default' : key);

  const toggleComparing = () => {
    setComparing(!comparing);
    setSelected([]);
  };

  // lấy từ items để phòng đã chọn không mất khi đang tìm kiếm
  const rooms = items.filter((h) => selected.includes(h.id));

  const chips = [
    { label: 'Chỉ yêu thích', on: onlyFav, press: () => setOnlyFav(!onlyFav) },
    { label: 'Gần nhất', on: sort === 'near', press: () => toggleSort('near') },
    { label: 'Giá tăng', on: sort === 'price', press: () => toggleSort('price') },
    { label: 'Chọn so sánh', on: comparing, press: toggleComparing },
  ];

  const keyword = query.trim().toLowerCase();
  // filter trả về mảng mới nên sort không làm đổi dữ liệu gốc
  const shown = items.filter(
    (h) => h.name.toLowerCase().includes(keyword) && (!onlyFav || favorites.includes(h.id))
  );
  if (sort === 'price') shown.sort((a, b) => a.price - b.price);
  if (sort === 'near') shown.sort((a, b) => distanceKm(a, SCHOOL) - distanceKm(b, SCHOOL));

  if (loading) {
    return <ActivityIndicator style={styles.loading} size="large" color={colors.brand} />;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Tìm theo tên"
        value={query}
        onChangeText={setQuery}
      />
      <View style={styles.sorts}>
        {chips.map((c) => (
          <Pressable key={c.label} style={[styles.chip, c.on && styles.chipOn]} onPress={c.press}>
            <Text style={{ color: c.on ? '#fff' : colors.ink }}>{c.label}</Text>
          </Pressable>
        ))}
      </View>
      {comparing && rooms.length < 2 && <Text>Chạm vào thẻ để chọn ({rooms.length}/2)</Text>}
      <FlatList
        data={shown}
        extraData={[favorites, selected, comparing]}
        style={{ flex: 1 }}
        keyExtractor={(h) => h.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy</Text>}
        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            favorite={favorites.includes(item.id)}
            distance={sort === 'near' ? distanceKm(item, SCHOOL) : undefined}
            selected={selected.includes(item.id)}
            onPress={() =>
              comparing ? toggleSelected(item.id) : navigation.navigate('Detail', { homestay: item })
            }
            onLongPress={() => toggleFavorite(item.id)}
          />
        )}
      />
      {rooms.length === 2 && (
        <CompareBar
          rooms={rooms}
          onChoose={(room) => navigation.navigate('Detail', { homestay: room })}
          onClear={() => setSelected([])}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1 },
  container: { flex: 1, padding: space.md, gap: space.md, backgroundColor: colors.bg },
  search: { backgroundColor: colors.card, borderRadius: radius.pill, paddingHorizontal: space.md, paddingVertical: 12 },
  sorts: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: { paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radius.pill, backgroundColor: colors.card },
  chipOn: { backgroundColor: colors.brand },
  list: { gap: space.sm },
  empty: { textAlign: 'center', color: colors.mute, marginTop: space.lg },
});
