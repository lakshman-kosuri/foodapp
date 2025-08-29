import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import CustomButton from '../components/CustomButton';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { showSuccess } from '../components/ToastMessage';

export default function FoodDetailScreen({ route, navigation }) {
  const { item } = route.params || {};
  const dispatch = useDispatch();

  const add = () => {
    dispatch(addToCart({ id:item.id, name:item.name, price:Number(item.price), image:item.image, qty:1 }));
    showSuccess('Added to cart', item.name);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {item?.image ? <Image source={{ uri:item.image }} style={styles.img} /> : <View style={[styles.img, {backgroundColor:'#eee'}]} />}
      <Text style={styles.name}>{item?.name}</Text>
      <Text style={styles.price}>₹{Number(item?.price).toFixed(2)}</Text>
      <Text style={styles.desc}>{item?.description}</Text>
      <CustomButton title="Add to cart" onPress={add} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16, backgroundColor:'#fff' },
  img:{ width:'100%', height:220, borderRadius:16, marginBottom:12 },
  name:{ fontSize:22, fontWeight:'800' },
  price:{ fontSize:18, fontWeight:'700', marginVertical:6 },
  desc:{ color:'#666', marginBottom:16 }
});
