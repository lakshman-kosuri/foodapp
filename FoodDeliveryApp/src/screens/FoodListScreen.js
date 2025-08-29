import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Switch,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFood } from '../store/foodSlice';
import { addToCart } from '../store/cartSlice';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function FoodListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.food);
  const [grid, setGrid] = useState(false);

  useEffect(() => {
    dispatch(fetchFood());
  }, [dispatch]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6600" />
        <Text style={styles.loadingText}>Loading delicious food...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Ionicons name="alert-circle-outline" size={48} color="red" />
        <Text style={styles.errorTitle}>Oops!</Text>
        <Text style={styles.errorText}>Failed to load food items.</Text>
        <Text style={styles.errorSub}>{error}</Text>
        <TouchableOpacity
          style={styles.retryBtn}
          onPress={() => dispatch(fetchFood())}
        >
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={{ flex: grid ? 0.48 : 1, marginBottom: 16 }}>
      <View style={styles.card}>
        <Image source={{ uri: item.image_url }} style={styles.image} />
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>₹{item.price}</Text>

        <View style={styles.buttonsContainer}>
          {/* Add to Cart */}
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() =>
              dispatch(
                addToCart({
                  id: item.id,
                  name: item.name,
                  price: Number(item.price),
                  image: item.image_url,
                  qty: 1,
                })
              )
            }
          >
            <Text style={styles.addBtnText}>Add to Cart</Text>
          </TouchableOpacity>

          {/* Buy Now */}
          <TouchableOpacity
            style={styles.buyBtn}
            onPress={() =>
              navigation.navigate('Checkout', {
                items: [
                  {
                    id: item.id,
                    name: item.name,
                    price: Number(item.price),
                    image: item.image_url,
                    qty: 1,
                  },
                ],
              })
            }
          >
            <Text style={styles.buyBtnText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our Menu</Text>
        <View style={styles.toggle}>
          <Ionicons
            name={grid ? 'grid-outline' : 'list-outline'}
            size={22}
            color="#555"
            style={{ marginRight: 6 }}
          />
          <Switch
            value={grid}
            onValueChange={setGrid}
            thumbColor={grid ? '#ff6600' : '#fff'}
            trackColor={{ false: '#ccc', true: '#ffcc99' }}
          />
        </View>
      </View>

      <FlatList
        data={items}
        key={grid ? 'g' : 'l'}
        numColumns={grid ? 2 : 1}
        keyExtractor={(it) => String(it.id)}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={grid ? { justifyContent: 'space-between' } : undefined}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#333' },
  toggle: { flexDirection: 'row', alignItems: 'center' },
  listContainer: { padding: 12, paddingBottom: 30 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 8, fontSize: 16, color: '#777' },
  errorTitle: { fontSize: 22, fontWeight: '700', color: 'red', marginBottom: 6 },
  errorText: { fontSize: 16, fontWeight: '500', color: '#444' },
  errorSub: { fontSize: 14, color: '#777', marginBottom: 12, textAlign: 'center', paddingHorizontal: 20 },
  retryBtn: { paddingHorizontal: 18, paddingVertical: 10, backgroundColor: '#ff6600', borderRadius: 8, marginTop: 8 },
  retryText: { color: '#fff', fontSize: 16, fontWeight: '600' },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: { width: '100%', height: 150, borderRadius: 12, marginBottom: 8 },
  name: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 4 },
  description: { fontSize: 14, color: '#666', marginBottom: 6 },
  price: { fontSize: 16, fontWeight: '600', color: '#ff6600', marginBottom: 8 },

  buttonsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  addBtn: { flex: 1, marginRight: 6, backgroundColor: '#fff', borderColor: '#ff6600', borderWidth: 1, paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  addBtnText: { color: '#ff6600', fontWeight: '600', fontSize: 14 },
  buyBtn: { flex: 1, marginLeft: 6, backgroundColor: '#ff6600', paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  buyBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
