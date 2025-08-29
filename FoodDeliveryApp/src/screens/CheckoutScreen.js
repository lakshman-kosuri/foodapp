import React from 'react';
import { View, Text, Button, Alert, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import RazorpayCheckout from 'react-native-razorpay';
import { clearCart } from '../store/cartSlice';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function CheckoutScreen({ route, navigation }) {
  const cartItems = useSelector((state) => state.cart.items || []);
  const user = useSelector((state) => state.auth.user || {});
  const dispatch = useDispatch();

  // Determine items to checkout
  const itemsToCheckout = (() => {
    const buyNow = route.params?.items;
    if (buyNow) return Array.isArray(buyNow) ? buyNow : [buyNow];
    return cartItems;
  })();

  if (itemsToCheckout.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No items to checkout!</Text>
      </View>
    );
  }

  const subtotal = itemsToCheckout.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0);
  const deliveryCharge = subtotal > 500 ? 0 : 50;
  const totalAmount = subtotal + deliveryCharge;

  // Create order in backend
  const createOrder = async () => {
    if (!user.id) {
      Alert.alert('Error', 'User not logged in');
      return;
    }

    const payload = {
      amount: totalAmount,
      user_id: user.id,
      items: itemsToCheckout.map(i => ({
        food_id: i.id,
        quantity: i.qty,
        total_price: i.price * i.qty
      }))
    };

    try {
      const res = await fetch('http://192.168.1.172/Backend/api/orders/create_order.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      console.log('Order response:', data);

      if (data.id) {
        openRazorpay(data.id, totalAmount);
      } else {
        Alert.alert('Error', data.error || 'Unable to create order');
      }
    } catch (error) {
      console.log('Fetch error:', error);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  // Open Razorpay payment
  const openRazorpay = (orderId, amount) => {
    const options = {
      description: 'Food Order Payment',
      currency: 'INR',
      key: 'rzp_test_11krXBMmubInXJ',
      amount: amount * 100,
      order_id: orderId,
      prefill: { 
        email: user.email || '', 
        contact: user.phone || '', 
        name: user.name || '' 
      },
      theme: { color: '#ff6600' },
    };

    RazorpayCheckout.open(options)
      .then(payment => {
        Alert.alert('Success', `Payment ID: ${payment.razorpay_payment_id}`);
        if (!route.params?.items) dispatch(clearCart()); // clear cart if checkout from cart
        navigation.navigate('Confirm'); 
      })
      .catch(error => {
        Alert.alert('Error', `Payment failed: ${error.description}`);
      });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Checkout</Text>
      </View>

      {/* Items list */}
      <FlatList
        data={itemsToCheckout}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image || '' }} style={styles.image} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.name}>{item.name || 'No name'}</Text>
              <Text>Qty: {item.qty || 1}</Text>
              <Text>Price: ₹{item.price ? item.price * (item.qty || 1) : 0}</Text>
            </View>
          </View>
        )}
      />

      {/* Summary */}
      <View style={styles.summary}>
        <Text>Subtotal: ₹{subtotal}</Text>
        <Text>Delivery: ₹{deliveryCharge}</Text>
        <Text style={styles.total}>Total: ₹{totalAmount}</Text>
      </View>

      <Button title="Pay Now" onPress={createOrder} color="#ff6600" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backBtn: { marginRight: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#333' },
  item: { flexDirection: 'row', marginBottom: 12, alignItems: 'center', backgroundColor: '#f8f8f8', padding: 10, borderRadius: 8 },
  image: { width: 60, height: 60, borderRadius: 8 },
  name: { fontSize: 16, fontWeight: '600', color: '#333' },
  summary: { marginVertical: 16 },
  total: { fontSize: 18, fontWeight: '700', marginTop: 4 },
});
