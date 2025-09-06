import {
  ScrollView,
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
} from "react-native";
import mockProducts from "../model/mockdata";

const MyProduct = () => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={true}
      bounces={true}
      scrollEnabled={true}
    >
      {mockProducts.map((item) => (
        <TouchableOpacity
          key={item.id}
          onstyle={styles.productItem}
          onPress={() => console.log("Pressed", item.name)}
          activeOpacity={0.5}
        >
          <View style={styles.productDetails}>
            <Text style={styles.productId}>{item.id}</Text>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productCategory}>หมวดหมู่ {item.category}</Text>
            <Text style={styles.productPrice}>{item.price} บาท </Text>
            <Text style={styles.productexpiryDate}>
              วันหมดอายุ {item.expiryDate}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#f0f0f0",
    padding: 10,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  productDetails: {
    
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  contentContainer: {
    paddingBottom: 20,
    alignItems: "center",
    alignContent: "center",
  },
  productItem: {
    backgroundColor: "#ffffff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    width: "100%",
  },
  productId: {
    fontWeight: "bold",
    marginRight: 10,
  },
  productName: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  productCategory: {
    textAlign: "center",
    fontSize: 14,
  },
  productPrice: {
    fontWeight: "bold",
    color: "#4CAF50",
  },
  productexpiryDate: {
    fontStyle: "italic",
    color: "#888",
  },
});

export default MyProduct;
