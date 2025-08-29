import client from './client';

export const submitFeedbackApi = async (payload) => {
  try {
    const { data } = await client.post('/feedback/submit_feedback.php', payload);
    return data;
  } catch (error) {
    console.log('API Error:', error.response?.data || error.message);
    return { status: 'error', message: error.response?.data?.message || error.message };
  }
};
