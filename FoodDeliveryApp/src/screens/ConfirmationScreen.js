import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function ConfirmationScreen({ route, navigation }) {
  const order = route.params?.order;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thank you! 🎉</Text>
      <Text style={styles.msg}>Your order has been placed successfully.</Text>
      {order?.id ? <Text style={styles.order}>Order ID: {order.id}</Text> : null}
      <CustomButton title="Go to Orders" onPress={() => navigation.navigate('Orders')} style={{ marginTop: 16 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center', padding:16, backgroundColor:'#fff' },
  title:{ fontSize:24, fontWeight:'900' },
  msg:{ marginTop:8, color:'#555' },
  order:{ marginTop:6, fontWeight:'700' }
});
