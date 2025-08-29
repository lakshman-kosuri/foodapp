import client from './client';

export const fetchFoodItemsApi = async () => {
  const { data } = await client.get('/food/get_food_items.php');

  if (data.status === 'success') {
    return data.data; // only the array of food items
  } else {
    throw new Error(data.message || 'Failed to fetch food items');
  }
};
