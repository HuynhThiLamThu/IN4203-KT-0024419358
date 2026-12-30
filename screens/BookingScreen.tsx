import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { formatPrice } from '../utils/format';

// Giả định: đề và dữ liệu mẫu không có giá ăn sáng
const BREAKFAST_PER_NIGHT = 50000;

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [errors, setErrors] = useState({ name: '', phone: '' });
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);

  const [nights, setNights] = useState(1);
  // tính lại mỗi lần vẽ, không cần state riêng
  const total = nights * (homestay.price + (breakfast ? BREAKFAST_PER_NIGHT : 0));

  const submit = () => {
    const next = {
      name: name.trim() ? '' : 'Họ tên không được để trống',
      // số 0 đứng đầu, theo sau đúng 9 chữ số
      phone: /^0\d{9}$/.test(phone) ? '' : 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0',
    };
    setErrors(next);
    if (!next.name && !next.phone) setVisible(true);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text>Họ tên</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />
      {!!errors.name && <Text style={styles.error}>{errors.name}</Text>}

      <Text>Số điện thoại</Text>
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      {!!errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

      <View style={styles.row}>
        <Text>Có ăn sáng</Text>
        <Switch value={breakfast} onValueChange={setBreakfast} />
      </View>

      <View style={styles.row}>
        <Text>Số đêm</Text>
        <View style={styles.stepper}>
          <Pressable style={styles.step} onPress={() => setNights(Math.max(1, nights - 1))}>
            <Text style={styles.title}>-</Text>
          </Pressable>
          <Text style={styles.title}>{nights}</Text>
          <Pressable style={styles.step} onPress={() => setNights(nights + 1)}>
            <Text style={styles.title}>+</Text>
          </Pressable>
        </View>
      </View>
      <Text>Phụ phí ăn sáng: {formatPrice(BREAKFAST_PER_NIGHT)} mỗi đêm</Text>
      <Text style={styles.title}>Tạm tính: {formatPrice(total)}</Text>

      <Pressable style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Đặt phòng</Text>
      </Pressable>

      <Modal visible={visible} transparent animationType="fade" onRequestClose={() => { if (!done) setVisible(false); }}>
        <View style={styles.overlay}>
          <View style={styles.box}>
            {done ? (
              <>
                <Text style={styles.title}>Đặt phòng thành công</Text>
                <Pressable style={styles.button} onPress={() => navigation.popToTop()}>
                  <Text style={styles.buttonText}>Về danh sách</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={styles.title}>Xác nhận đặt phòng</Text>
                <Text>Homestay: {homestay.name}</Text>
                <Text>Họ tên: {name.trim()}</Text>
                <Text>Điện thoại: {phone}</Text>
                <Text>Ăn sáng: {breakfast ? 'Có' : 'Không'}</Text>
                <Text>Số đêm: {nights}</Text>
                <Text style={styles.title}>Tổng tiền: {formatPrice(total)}</Text>
                <View style={styles.row}>
                  <Pressable style={styles.cancel} onPress={() => setVisible(false)}>
                    <Text>Huỷ</Text>
                  </Pressable>
                  <Pressable style={styles.button} onPress={() => setDone(true)}>
                    <Text style={styles.buttonText}>Đồng ý</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.lg, gap: space.sm },
  input: { backgroundColor: colors.card, borderRadius: 10, padding: 12 },
  error: { color: colors.accent },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: space.sm },
  button: { backgroundColor: colors.brand, padding: space.md, borderRadius: radius.pill, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  step: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  cancel: { padding: space.md },
  overlay: { flex: 1, justifyContent: 'center', padding: space.lg, backgroundColor: 'rgba(0,0,0,0.4)' },
  box: { backgroundColor: colors.card, borderRadius: radius.card, padding: space.lg, gap: space.sm },
  title: { fontSize: 18, fontWeight: '700' },
});
