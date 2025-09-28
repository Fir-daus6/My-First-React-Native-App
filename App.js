import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, Image, ScrollView } from 'react-native';

// === Counter Component ===
const Counter = ({ incrementLabel, decrementLabel }) => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Counter</Text>
      <Text style={styles.counterValue}>{count}</Text>
      <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
          <Button title={incrementLabel} onPress={() => setCount(count + 1)} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title={decrementLabel} onPress={() => setCount(count - 1)} />
        </View>
      </View>
    </View>
  );
};

// === Random User Component ===
// === Random User Component ===
const RandomUser = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const getUser = async () => {
    try {
      setError(null);
      const response = await fetch('https://randomuser.me/api/');
      const data = await response.json();
      const person = data.results[0];
      setUser({
        name: `${person.name.first} ${person.name.last}`,
        picture: person.picture.large,
      });
    } catch (err) {
      setError('Failed to fetch user.');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Random User</Text>
      <Button title="Get User" onPress={getUser} />
      {user && (
        <View style={styles.userDetails}>
          <Image source={{ uri: user.picture }} style={styles.image} />
          <Text style={styles.userName}>{user.name}</Text>
        </View>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};


// === Main App ===
export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Greeting */}
      <Text style={styles.greeting}>Hello, Firdaus!</Text>
      <StatusBar style="auto" />

      {/* Counter Feature */}
      <Counter incrementLabel="Increase" decrementLabel="Decrease" />

      {/* Random User Feature */}
      <RandomUser />
    </ScrollView>
  );
}

// === Styles ===
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20,
    paddingTop: 50,
  },
  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
  },
  counterValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#444',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  userDetails: {
    marginTop: 20,
    alignItems: 'center',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  userName: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: '500',
  },
  error: {
    marginTop: 10,
    color:'red',
  },});