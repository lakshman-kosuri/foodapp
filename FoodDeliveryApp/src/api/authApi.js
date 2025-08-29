import client from './client';

export const loginApi = async (email, password) => {
  const { data } = await client.post('auth/login.php', { email, password });
  return data;
};

export const registerApi = async (payload) => {
  const { data } = await client.post('auth/register.php', payload);
  return data;
};

export const profileApi = async (userId) => {
  const { data } = await client.get(`auth/profile.php?user_id=${userId}`);
  return data;
};
