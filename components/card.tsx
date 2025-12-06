import { Text, View } from "react-native"

export const Card = ({title}: {title: string}) => {
    return (
        <View style={{width: "100%", borderRadius: 12}}>
            <Text style={{fontSize: 18}}>{title}</Text>
        </View>
    )
}