import { View, Text, SafeAreaView, StyleSheet, Button } from "react-native";
import { useState } from "react";
import Mysummary from "./MySummary";

const MyBody = () => {
  const [data, setData] = useState(0);
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.bodyContent}>
        <Text>My data : {data}</Text>
        <Button title="Click Me" onPress={() => setData(data + 1)} />
      </View>
        <Mysummary propdata={data}/>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  bodyContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default MyBody;
