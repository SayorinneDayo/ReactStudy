import {useState, useEffect } from 'react';
import {Text, View } from 'react-native';


export const Summary = ({propdata}) => {

    const [price, setPrice] = useState(0);
    useEffect(() => {
        const calculatePrice = (quantity) => {
            const unitPrice = 50;
            const total = quantity * unitPrice;
            setPrice(total);
        };

        calculatePrice(propdata);
    }, [propdata]);

    return (
        <View style={styles.summaryContainer}>
            <Text>Summary Component {price}</Text>
        </View>
        
    );
}

export default Summary;