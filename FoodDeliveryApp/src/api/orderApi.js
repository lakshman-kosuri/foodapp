import client from './client';

export const placeOrderApi = async (payload) => {
  const { data } = await client.post('/orders/place_order.php', payload);
  return data;
};

export const getOrdersApi = async (userId) => {
  const { data } = await client.get(`/get_orders.php?user_id=${userId}`);
  return data;
};
