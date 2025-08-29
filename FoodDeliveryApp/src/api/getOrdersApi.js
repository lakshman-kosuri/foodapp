import client from './client';

export const getOrdersApi = async (userId) => {
  const { data } = await client.get(`/orders/get_orders.php?user_id=${userId}`);
  return data; // returns { status: 'success', orders: [...] }
};
