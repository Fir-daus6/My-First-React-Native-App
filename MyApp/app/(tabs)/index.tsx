import React, { useState } from "react";
import { StyleSheet, Text, View, Button, Image, ScrollView } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack";

type RootStackParamList = {
  AppTypes: undefined;
  GradeCalculator: undefined;
  HelloFridaus: undefined;
  Counter: undefined;
  RandomUser: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// Props type for navigation
type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

// Session 1 – App Types
function AppTypesScreen({ navigation }: ScreenProps<"AppTypes">) {
  const table = [
    { type: "Native", example: "WhatsApp", advantages: "Fast, smooth UI", disadvantages: "Expensive, separate codebases" },
    { type: "Web", example: "Gmail Web", advantages: "Easy updates, runs everywhere", disadvantages: "Limited offline/device features" },
    { type: "Hybrid", example: "Uber (early)", advantages: "Cheaper, single code", disadvantages: "Slower, not smooth" },
    { type: "Cross-Platform", example: "Instagram", advantages: "One codebase, native-like", disadvantages: "Some native modules harder" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>App Types Comparison</Text>
      {table.map((row, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.text}><Text style={styles.bold}>{row.type}</Text></Text>
          <Text>Example: {row.example}</Text>
          <Text>✅ {row.advantages}</Text>
          <Text>❌ {row.disadvantages}</Text>
        </View>
      ))}
      <Button title="Next: Grade Calculator" onPress={() => navigation.navigate("GradeCalculator")} />
    </ScrollView>
  );
}

// Session 2 – Grade Calculator
function GradeCalculatorScreen({ navigation }: ScreenProps<"GradeCalculator">) {
  const scores = [85, 74, 90, 66, 80];
  let total = scores.reduce((a, b) => a + b, 0);
  let avg = total / scores.length;
  let grade = avg >= 80 ? "A" : avg >= 70 ? "B" : avg >= 60 ? "C" : avg >= 50 ? "D" : "F";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grade Calculator</Text>
      <Text>Scores: {scores.join(", ")}</Text>
      <Text>Total: {total}</Text>
      <Text>Average: {avg}</Text>
      <Text>Grade: {grade}</Text>
      <Button title="Next: Hello Fridaus" onPress={() => navigation.navigate("HelloFridaus")} />
    </View>
  );
}

// Session 3 – Hello Fridaus
function HelloFridausScreen({ navigation }: ScreenProps<"HelloFridaus">) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, Fridaus!</Text>
      <Button title="Next: Counter App" onPress={() => navigation.navigate("Counter")} />
    </View>
  );
}

// Session 3 – Counter App
function CounterScreen({ navigation }: ScreenProps<"Counter">) {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter for Fridaus</Text>
      <Text style={styles.text}>Count: {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
      <Button title="Decrement" onPress={() => setCount(count - 1)} />
      <Button title="Next: Random User" onPress={() => navigation.navigate("RandomUser")} />
    </View>
  );
}

// Session 2 & 3 – Random User
type User = {
  name: string;
  picture: string;
};

function RandomUserScreen() {
  const [user, setUser] = useState<User | null>(null);

  const fetchUser = async () => {
    try {
      const response = await fetch("https://randomuser.me/api/");
      const data = await response.json();
      const person = data.results[0];
      setUser({
        name: `${person.name.first} ${person.name.last}`,
        picture: person.picture.large,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Get Random User" onPress={fetchUser} />
      {user && (
        <View style={styles.card}>
          <Image source={{ uri: user.picture }} style={styles.image} />
          <Text style={styles.text}>{user.name}</Text>
        </View>
      )}
    </View>
  );
}

// Root App
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="AppTypes">
        <Stack.Screen name="AppTypes" component={AppTypesScreen} />
        <Stack.Screen name="GradeCalculator" component={GradeCalculatorScreen} />
        <Stack.Screen name="HelloFridaus" component={HelloFridausScreen} />
        <Stack.Screen name="Counter" component={CounterScreen} />
        <Stack.Screen name="RandomUser" component={RandomUserScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  text: {
    fontSize: 18,
    marginVertical: 5,
  },
  bold: {
    fontWeight: "bold",
  },
  card: {
    padding: 10,
    marginVertical: 8,
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    elevation: 2,
    width: "90%",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 10,
  },
});
