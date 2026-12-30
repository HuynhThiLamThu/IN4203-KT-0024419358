import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/format';
import { IMAGES } from '../data/images';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { homestay } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={IMAGES[homestay.id]} style={styles.photo} />
        <View style={styles.content}>
          <Text style={styles.name}>{homestay.name}</Text>
          <Text style={styles.mute}>
            📍 {homestay.area}, cách Trường {distanceKm(homestay, SCHOOL).toFixed(1)} km
          </Text>
          <Text style={styles.heading}>Giới thiệu</Text>
          <Text style={styles.desc}>{homestay.desc}</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <View>
          <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
          <Text style={styles.mute}>mỗi đêm</Text>
        </View>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Booking', { homestay })}>
          <Text style={styles.buttonText}>Đặt phòng</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    photo: { width: '100%', height: 260 },
    content: { padding: space.lg, gap: space.sm },
    heading: { fontSize: 18, fontWeight: '700', marginTop: space.md },
    desc: { fontSize: 16, lineHeight: 24 },
    footer: {
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
      padding: space.md, paddingBottom: space.lg, backgroundColor: colors.card,
    },
    container: { flex: 1, backgroundColor: colors.bg },
    name: { fontSize: 28, fontWeight: '700', color: colors.ink },
    price: { fontSize: 20, color: colors.brand, fontWeight: '600' },
    mute: { color: colors.mute },
    button: { backgroundColor: colors.brand, padding: space.md, borderRadius: radius.pill, alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: '700' },
});
