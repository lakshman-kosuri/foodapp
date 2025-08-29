import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';

// Auth Screens
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';

// App Screens
import HomeScreen from '../screens/HomeScreen';
import FoodListScreen from '../screens/FoodListScreen';
import FoodDetailScreen from '../screens/FoodDetailScreen';
import CartScreen from '../screens/CartScreen';
import OrdersScreen from '../screens/OrdersScreen';
import FeedbackScreen from '../screens/FeedbackScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import CheckoutScreen from '../screens/CheckoutScreen'; // <-- import CheckoutScreen

// Import icons
import homeIcon from '../assets/icons/home.png';
import foodIcon from '../assets/icons/food.png';
import cartIcon from '../assets/icons/cart.png';
import ordersIcon from '../assets/icons/orders.png';
import userIcon from '../assets/icons/user.png';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tabs with icons
function MainTabs() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={homeIcon}
              style={{ width: 24, height: 24, tintColor: focused ? '#007BFF' : '#888' }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Food"
        component={FoodListScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={foodIcon}
              style={{ width: 24, height: 24, tintColor: focused ? '#007BFF' : '#888' }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ width: 28, height: 28 }}>
              <Image
                source={cartIcon}
                style={{ width: 24, height: 24, tintColor: focused ? '#007BFF' : '#888' }}
              />
              {totalCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{totalCount}</Text>
                </View>
              )}
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={ordersIcon}
              style={{ width: 24, height: 24, tintColor: focused ? '#007BFF' : '#888' }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={userIcon}
              style={{ width: 24, height: 24, tintColor: focused ? '#007BFF' : '#888' }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
});

// Main Stack Navigator
export default function AppNavigator() {
  const isLoggedIn = useSelector((s) => s.auth.isLoggedIn);

  return (
   <Stack.Navigator screenOptions={{ headerShown: false }}>
  {isLoggedIn
    ? [
        <Stack.Screen key="MainTabs" name="MainTabs" component={MainTabs} />,
        <Stack.Screen key="FoodDetail" name="FoodDetail" component={FoodDetailScreen} options={{ title: 'Details' }} />,
        <Stack.Screen key="Checkout" name="Checkout" component={CheckoutScreen} options={{ title: 'Checkout' }} />,
        <Stack.Screen key="Feedback" name="Feedback" component={FeedbackScreen} options={{ title: 'Feedback' }} />,
        <Stack.Screen key="Confirm" name="Confirm" component={ConfirmationScreen} options={{ title: 'Order Confirmation' }} />
      ]
    : [
        <Stack.Screen key="Login" name="Login" component={LoginScreen} />,
        <Stack.Screen key="Register" name="Register" component={RegisterScreen} options={{ title: 'Create account' }} />
      ]}
</Stack.Navigator>
  );
}
