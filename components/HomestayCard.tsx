import { useEffect, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { IMAGES } from '../data/images';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';
import { formatPrice } from '../utils/format';

interface Props {
  homestay: Homestay;
  favorite: boolean;
  selected: boolean;
  distance?: number; // chỉ truyền khi sắp xếp "Gần Trường"
  onPress: () => void;
  onLongPress: () => void;
}

export default function HomestayCard({ homestay, favorite, selected, distance, onPress, onLongPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const heartScale = useRef(new Animated.Value(0.65)).current;

  const animatePress = (pressed: boolean) => {
    Animated.timing(scale, {
      toValue: pressed ? 0.98 : 1,
      duration: pressed ? 100 : 160,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    if (!favorite) {
      heartScale.setValue(0.65);
      return;
    }
    const animation = Animated.spring(heartScale, {
      toValue: 1,
      friction: 5,
      tension: 130,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [favorite, heartScale]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
    <Pressable
      style={[styles.card, selected && styles.selected]}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={450}
      onPressIn={() => animatePress(true)}
      onPressOut={() => animatePress(false)}
    >
      <View style={styles.photoContainer}>
        <Image source={IMAGES[homestay.id]} style={styles.photo} resizeMode="cover" accessibilityLabel={`Ảnh ${homestay.name}`} />
        {favorite && (
          <Animated.Text style={[styles.heart, { transform: [{ scale: heartScale }] }]} accessibilityLabel="Đã yêu thích">
            ❤️
          </Animated.Text>
        )}
      </View>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name}>
            {homestay.name}
          </Text>
          <Text style={styles.area}>
            {homestay.area}
            {distance !== undefined ? `, cách ${distance.toFixed(1)} km` : ''}
          </Text>
        </View>
        <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
      </View>
    </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  selected: { borderColor: colors.brand },
  card: {
    borderWidth: 2,
    borderColor: 'transparent',
    gap: space.sm,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  photoContainer: { position: 'relative' },
  heart: { position: 'absolute', top: 8, right: 8, fontSize: 24, backgroundColor: '#ffffffdd', borderRadius: 20, padding: 4 },
  photo: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    backgroundColor: colors.bg,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: colors.ink },
  area: { color: colors.mute },
  price: { fontWeight: '700', color: colors.ink },
});
