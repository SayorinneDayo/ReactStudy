import HomeScreen from "./src/screen/HomeScreen";
import { SafeAreaView, StyleSheet } from "react-native";


export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <HomeScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "down",
    justifyContent: "center",
  },
});
