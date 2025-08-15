import { View } from "react-native";

export default function CenterBox() {
    return (
        <View className="w-full h-full items-center justify-center">
            {/* <TouchableWithoutFeedback onPress={() => console.log("center square pressed")}> */}
            <View className="w-[20%] h-[30%] border items-center justify-center">
                {/* <TouchableWithoutFeedback onPress={() => console.log("center circle pressed")}> */}
                <View className="w-[40%] h-[40%] border rounded-full" />
                {/* </TouchableWithoutFeedback> */}
            </View>
            {/* </TouchableWithoutFeedback> */}
        </View>
    );
}
