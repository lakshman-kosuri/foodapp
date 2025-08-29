import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function FoodCard({ item, onPress, onAdd }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      {item?.image ? <Image source={{ uri: item.image }} style={styles.img} /> : <View style={[styles.img, styles.placeholder]} />}
      <View style={styles.row}>
        <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>₹{Number(item.price).toFixed(2)}</Text>
      </View>
      <Text numberOfLines={2} style={styles.desc}>{item.description}</Text>
      <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
        <Text style={styles.addTxt}>Add</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 12, elevation: 2 },
  img: { width: '100%', height: 140, borderRadius: 12, marginBottom: 8, backgroundColor: '#f2f2f2' },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontWeight: '700', fontSize: 16, flex: 1, marginRight: 8 },
  price: { fontWeight: '700' },
  desc: { color: '#666', marginTop: 4, minHeight: 34 },
  addBtn: { alignSelf: 'flex-end', backgroundColor: '#0a84ff', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 10, marginTop: 6 },
  addTxt: { color: '#fff', fontWeight: '700' }
});
