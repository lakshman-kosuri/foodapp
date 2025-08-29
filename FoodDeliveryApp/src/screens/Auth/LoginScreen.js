import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView } from 'react-native';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../store/authSlice';
import { showError, showSuccess } from '../../components/ToastMessage';
import { isEmail, minLen } from '../../utils/validators';
import AsyncStorage from '@react-native-async-storage/async-storage'; // For storing token

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const loading = useSelector((s) => s.auth.loading);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState({});

  const validate = () => {
    const e = {};
    if (!isEmail(email)) e.email = 'Enter valid email';
    if (!minLen(password, 4)) e.password = 'Min 4 chars';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const onLogin = async () => {
    if (!validate()) return;

    try {
      const res = await dispatch(login({ email, password }));
      console.log("Login Response:", res);

      if (res.meta.requestStatus === 'fulfilled') {
        const token = res.payload?.token; // backend returns token
        if (token) {
          await AsyncStorage.setItem('token', token); // Store token for future requests
        }
        showSuccess('Welcome', 'Logged in successfully');
        navigation.replace('MainTabs'); // Navigate to Home after login
      } else {
        showError('Login failed', res.payload?.message || 'Try again');
      }
    } catch (error) {
      console.error("Login Error:", error);
      showError('Login failed', error.message || 'Try again');
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.title}>Food Delivery</Text>
      <View style={styles.card}>
        <InputField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@email.com"
          keyboardType="email-address"
          error={err.email}
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••"
          secureTextEntry
          error={err.password}
        />
        <CustomButton title="Login" onPress={onLogin} loading={loading} />
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Register')}
        >
          Create new account
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f7f7f7' },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, elevation: 2 },
  link: { marginTop: 12, color: '#0a84ff', textAlign: 'center', fontWeight: '600' },
});
