import { StyleSheet, View , Text} from "react-native";
const MyHeader = () => {
    return (   
        <View style={styles.container}>
            <View>
                <Text style={styles.headText}>What da faq is this</Text>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        alignItems : "center",
        backgroundColor: "#ff0000ff",
        padding : 20,
        fontSize : 30,
        width : '100%',
    },
    headText : {
        fontSize : 30,
        color : "#ffffff"
    }
});

export default MyHeader;