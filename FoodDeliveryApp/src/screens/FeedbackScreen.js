import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import CustomButton from '../components/CustomButton';
import { submitFeedbackApi } from '../api/feedbackApi';
import { useSelector } from 'react-redux';
import { showError, showSuccess } from '../components/ToastMessage';
import { useNavigation } from '@react-navigation/native';

export default function FeedbackScreen() {
  const user = useSelector((s) => s.auth.user);
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(0); // Start with empty stars
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation(); // get navigation object

  const submit = async () => {
    if (!user?.id) {
      showError('Not logged in', 'Login to send feedback');
      return;
    }
    if (!message.trim()) {
      showError('Required', 'Please write your feedback');
      return;
    }
    setLoading(true);
    try {
      const res = await submitFeedbackApi({ user_id: user.id, message, rating });
      if (res?.status === 'success') {
        showSuccess('Thanks!', 'Feedback submitted successfully');
        setMessage('');
        setRating(0);
        // Navigate back to Home after submission
        setTimeout(() => {
          navigation.navigate('MainTabs'); // Replace 'Home' with your home screen name
        }, 500); // small delay to show success toast
      } else throw new Error(res?.message || 'Failed');
    } catch (e) {
      showError('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feedback</Text>
      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Your feedback..."
        multiline
        style={styles.textarea}
      />
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => setRating(star)}>
            <Image
              source={
                star <= rating
                  ? require('../assets/icons/star-filled.png')
                  : require('../assets/icons/star-outline.png')
              }
              style={styles.star}
            />
          </TouchableOpacity>
        ))}
      </View>
      <CustomButton title="Submit" onPress={submit} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
  textarea: {
    height: 120,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    textAlignVertical: 'top',
  },
  starsContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  star: { width: 32, height: 32, marginHorizontal: 4 },
});
