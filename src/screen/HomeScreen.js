import {StyleSheet, View, } from "react-native";
import MyHeader from "../components/MyHeader";
import MyBody from "../components/MyBody";
import MyProduct from "../components/MyProduct";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <MyHeader />
      <MyBody />
      <MyProduct />
    </View>
  );
};

styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default HomeScreen;
