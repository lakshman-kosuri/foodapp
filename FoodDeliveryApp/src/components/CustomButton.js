import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function CustomButton({ title, onPress, loading, disabled, style }) {
  return (
    <TouchableOpacity style={[styles.btn, style, (disabled || loading) && styles.disabled]} onPress={onPress} disabled={disabled || loading}>
      {loading ? <ActivityIndicator /> : <Text style={styles.txt}>{title}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: '#0a84ff', padding: 14, borderRadius: 12, alignItems: 'center' },
  txt: { color: '#fff', fontWeight: '700', fontSize: 16 },
  disabled: { opacity: 0.6 }
});
