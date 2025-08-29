import React, { useLayoutEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, removeFromCart, updateQty } from '../store/cartSlice';
import CustomButton from '../components/CustomButton';
import Ionicons from 'react-native-vector-icons/Ionicons';

function CartIcon({ navigation }) {
  const itemCount = useSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.qty, 0)
  );

  return (
    <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
      <Ionicons name="cart" size={28} color="#000" />
      {itemCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{itemCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function CartScreen({ navigation }) {
  const { items } = useSelector((s) => s.cart);
  const dispatch = useDispatch();

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <CartIcon navigation={navigation} />
    });
  }, [navigation]);

  // Navigate to CheckoutScreen instead of directly placing order
  const proceedToCheckout = () => {
    if (items.length === 0) return; // safety check
    navigation.navigate('Checkout', { items }); // pass cart items
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 40 }}>Your cart is empty</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
              <View style={styles.qty}>
                <TouchableOpacity
                  onPress={() =>
                    dispatch(updateQty({ id: item.id, qty: Math.max(1, item.qty - 1) }))
                  }
                >
                  <Text style={styles.qbtn}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtxt}>{item.qty}</Text>
                <TouchableOpacity
                  onPress={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}
                >
                  <Text style={styles.qbtn}>+</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.subtotal}>
                Subtotal: ₹{(item.price * item.qty).toFixed(2)}
              </Text>
            </View>
            <Text
              style={styles.remove}
              onPress={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.total}>Total: ₹{total.toFixed(2)}</Text>
        <CustomButton
          title="Place Order"
          onPress={proceedToCheckout} // navigate to checkout
          disabled={items.length === 0}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  row: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
  name: { fontWeight: '700', fontSize: 16 },
  price: { color: '#444', marginBottom: 4 },
  subtotal: { fontWeight: '600', marginTop: 4 },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qbtn: {
    fontSize: 18,
    width: 28,
    textAlign: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  qtxt: { minWidth: 20, textAlign: 'center' },
  remove: { marginLeft: 'auto', color: '#ff3b30' },
  footer: {
    padding: 12,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff'
  },
  total: { fontSize: 16, fontWeight: '800', marginBottom: 8 },
  badge: {
    position: 'absolute',
    right: -6,
    top: -3,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 5,
    minWidth: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});
