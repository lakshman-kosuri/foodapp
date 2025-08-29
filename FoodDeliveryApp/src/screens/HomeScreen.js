import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, TextInput } from 'react-native';

const popularCategories = [
  { id: 1, name: 'Pizza', image: require('../assets/categories/pizza.png') },
  { id: 2, name: 'Burgers', image: require('../assets/categories/burger.png') },
  { id: 3, name: 'Drinks', image: require('../assets/categories/drinks.png') },
];

const recommendedCategories = [
  { id: 4, name: 'Desserts', image: require('../assets/categories/dessert.png') },
  { id: 5, name: 'Healthy', image: require('../assets/categories/healthy.png') },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero & Search */}
      <View style={styles.hero}>
        {/* App Icon */}
        <Image
          source={require('../assets/ic_launcher.png')} // Add your ic_launcher.png inside assets folder
          style={styles.appLogo}
        />
        <Text style={styles.welcome}>Welcome 👋</Text>
        <Text style={styles.subtitle}>Find your favorite food</Text>
        <TextInput
          placeholder="Search for food..."
          style={styles.searchBar}
        />
      </View>

      {/* Popular Categories */}
      <Text style={styles.sectionTitle}>Popular Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {popularCategories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryCard}
            onPress={() => navigation.navigate('Food', { category: cat.name })}
          >
            <Image source={cat.image} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Recommended for You */}
      <Text style={styles.sectionTitle}>Recommended for You</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {recommendedCategories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryCard}
            onPress={() => navigation.navigate('Food', { category: cat.name })}
          >
            <Image source={cat.image} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hero: {
    padding: 20,
    backgroundColor: '#f8f8f8',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  appLogo: {
    width: 80, // Adjust size
    height: 80,
    marginBottom: 10,
    borderRadius: 20, // Optional if you want rounded edges
    resizeMode: 'contain',
  },
  welcome: { fontSize: 24, fontWeight: '800', color: '#333' },
  subtitle: { fontSize: 14, color: '#555', marginTop: 4 },
  searchBar: {
    marginTop: 12,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    width: '100%',
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginHorizontal: 20, marginBottom: 10 },
  categoryScroll: { paddingLeft: 20 },
  categoryCard: {
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  categoryImage: { width: 70, height: 70, marginBottom: 8, resizeMode: 'contain' },
  categoryName: { fontSize: 14, fontWeight: '600', color: '#333' },
});
