// 350000 -> "350.000 đ"
export const formatPrice = (n: number) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
