import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';

export default function OrdersScreen({ navigation }) {
  const user = useSelector((s) => s.auth.user);
  const isFocused = useIsFocused();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchOrders = async () => {
    if (!user?.id) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`http://192.168.1.172/Backend/api/orders/get_orders.php?user_id=${user.id}`);
      const data = await res.json();
      if (data.status === 'success') {
        setOrders(data.orders);
      } else {
        setError(data.message || 'Failed to fetch orders');
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchOrders(); // Always reload when screen comes into focus
    }
  }, [isFocused, user?.id]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchOrders();
    setRefreshing(false);
  };

  const renderOrderItem = ({ item }) => {
    const orderTotal = item.items.reduce((sum, i) => sum + Number(i.total_price), 0);

    // Determine status style
    let statusStyle = styles.pending;
    if (item.status === 'Delivered') statusStyle = styles.delivered;
    else if (item.status === 'Confirmed') statusStyle = styles.confirmed;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('OrderDetails', { order: item })}
      >
        <View style={styles.headerRow}>
          <Text style={styles.orderId}>#{item.order_id}</Text>
          <Text style={[styles.status, statusStyle]}>
            {item.status}
          </Text>
        </View>

        <Text style={styles.date}>{new Date(item.created_at).toLocaleString()}</Text>

        {item.items.map((i, idx) => (
          <View key={idx} style={styles.itemRow}>
            <Text style={styles.foodName}>Food ID: {i.food_id}</Text>
            <Text style={styles.qty}>x{i.quantity}</Text>
            <Text style={styles.price}>₹{Number(i.total_price).toFixed(2)}</Text>
          </View>
        ))}

        <View style={styles.footerRow}>
          <Text style={styles.total}>Total: ₹{orderTotal.toFixed(2)}</Text>
          <TouchableOpacity style={styles.trackBtn}>
            <Text style={styles.trackText}>Track</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) return <Text style={styles.center}>Loading your orders...</Text>;
  if (error) return <Text style={styles.center}>Error: {error}</Text>;

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(o) => String(o.order_id)}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.center}>No orders yet</Text>}
        renderItem={renderOrderItem}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  orderId: { fontSize: 16, fontWeight: '700', color: '#222' },
  status: { fontSize: 14, fontWeight: '600' },
  delivered: { color: '#28a745' },
  confirmed: { color: '#4CAF50' },
  pending: { color: '#ff9800' },

  date: { fontSize: 12, color: '#666', marginBottom: 10 },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },
  foodName: { fontSize: 14, color: '#333' },
  qty: { fontSize: 14, color: '#555' },
  price: { fontSize: 14, fontWeight: '600', color: '#000' },

  footerRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  total: { fontSize: 16, fontWeight: '700', color: '#000' },

  trackBtn: {
    backgroundColor: '#0a84ff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  trackText: { color: '#fff', fontWeight: '600', fontSize: 14 },

  center: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#666' },
});
