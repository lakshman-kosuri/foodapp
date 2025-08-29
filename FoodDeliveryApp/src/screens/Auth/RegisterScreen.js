import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, TouchableOpacity } from 'react-native';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../../store/authSlice';
import { showError, showSuccess } from '../../components/ToastMessage';
import { isEmail, minLen } from '../../utils/validators';

export default function RegisterScreen({ navigation }) {
  const dispatch = useDispatch();
  const loading = useSelector((s) => s.auth.loading);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
  });

  const [err, setErr] = useState({});

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const validate = () => {
    const e = {};
    if (!minLen(form.name, 2)) e.name = 'Enter full name';
    if (!isEmail(form.email)) e.email = 'Valid email required';
    if (!minLen(form.password, 4)) e.password = 'Min 4 chars';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const onRegister = async () => {
    if (!validate()) return;

    try {
      const res = await dispatch(register(form));
      console.log("Register Response:", res);

      if (res.meta.requestStatus === 'fulfilled') {
        showSuccess('Registered Successfully', 'Please login to continue');
        navigation.navigate('Login'); // go to Login screen
      } else {
        showError('Register failed', res.payload?.message || 'Try again');
      }
    } catch (error) {
      console.error("Register Error:", error);
      showError('Register failed', error.message || 'Try again');
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <View style={styles.card}>
        <InputField
          label="Name"
          value={form.name}
          onChangeText={(v) => set('name', v)}
          placeholder="Your name"
          error={err.name}
        />
        <InputField
          label="Email"
          value={form.email}
          onChangeText={(v) => set('email', v)}
          placeholder="you@email.com"
          keyboardType="email-address"
          error={err.email}
        />
        <InputField
          label="Password"
          value={form.password}
          onChangeText={(v) => set('password', v)}
          placeholder="••••"
          secureTextEntry
          error={err.password}
        />
        <InputField
          label="Phone"
          value={form.phone}
          onChangeText={(v) => set('phone', v)}
          placeholder="9876543210"
          keyboardType="phone-pad"
        />
        <InputField
          label="Address"
          value={form.address}
          onChangeText={(v) => set('address', v)}
          placeholder="Door no, street, city"
        />

        <CustomButton title="Register" onPress={onRegister} loading={loading} />

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLink}>
          <Text style={styles.loginText}>Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f7f7f7' },
  title: { fontSize: 24, fontWeight: '800', textAlign: 'center', marginBottom: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, elevation: 2 },
  loginLink: { marginTop: 16 },
  loginText: { textAlign: 'center', color: '#007BFF', fontWeight: '500' },
});
