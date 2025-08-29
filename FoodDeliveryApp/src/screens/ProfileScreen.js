import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import CustomButton from '../components/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
import { loadProfile, logout } from '../store/authSlice';

export default function ProfileScreen({ navigation }) {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?.id) dispatch(loadProfile(user.id));
  }, [user?.id, dispatch]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      {user ? (
        <View style={styles.card}>
          <View style={styles.header}>
            <Image
              source={
                user.avatar
                  ? { uri: user.avatar }
                  : require('../assets/default-avatar.png')
              }
              style={styles.avatar}
            />
            <View>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.info}>Phone: {user.phone}</Text>
            <Text style={styles.info}>Address: {user.address}</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => navigation.navigate('Orders')}
            >
              <Text style={styles.primaryBtnTxt}>My Orders</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => navigation.navigate('EditProfile')}
            >
              <Text style={styles.secondaryBtnTxt}>Edit Profile</Text>
            </TouchableOpacity>

            <CustomButton
              title="Logout"
              onPress={() => dispatch(logout())}
              style={styles.logoutBtn}
            />
          </View>
        </View>
      ) : (
        <Text style={styles.notLoggedIn}>Please log in to view your profile</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20, color: '#222' },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  avatar: { width: 70, height: 70, borderRadius: 35, marginRight: 16 },
  name: { fontSize: 20, fontWeight: '700', color: '#111' },
  email: { fontSize: 14, color: '#555' },

  infoBox: { marginBottom: 20 },
  info: { fontSize: 14, color: '#333', marginBottom: 6 },

  actions: {},
  primaryBtn: {
    backgroundColor: '#0a84ff',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  primaryBtnTxt: { color: '#fff', fontSize: 16, fontWeight: '600', textAlign: 'center' },

  secondaryBtn: {
    backgroundColor: '#f2f2f2',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  secondaryBtnTxt: { color: '#333', fontSize: 16, fontWeight: '600', textAlign: 'center' },

  logoutBtn: { backgroundColor: '#ff3b30', marginTop: 10 },
  notLoggedIn: { textAlign: 'center', fontSize: 16, color: '#888' },
});
