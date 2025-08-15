import LeftBox from "@/components/helpers/LeftBox";
import RightBox from "@/components/helpers/RightBox";
import { useRef, useState } from "react";
import {
    GestureResponderEvent,
    ImageBackground,
    TouchableWithoutFeedback,
    View,
    type View as ViewType,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { SafeAreaView } from "react-native-safe-area-context";

interface ClickDataInterface {
    locationX: number;
    locationY: number;
    isIn50: boolean;
    is50Side: string;
    team: "us" | "opponent" | "";
    strategy: string;
}

export default function Index() {
    const [clickData, setClickData] = useState<ClickDataInterface | null>(null);
    const [fieldPosition, setFieldPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const fieldRef = useRef<ViewType>(null);

    const strategyOptions = [
        { label: "Select Strategy", value: "" },
        { label: "Attack", value: "attack" },
        { label: "Defend", value: "defend" },
        { label: "Counter", value: "counter" },
        { label: "Press", value: "press" },
        { label: "Hold", value: "hold" },
    ];

    const [usOpen, setUsOpen] = useState(false);
    const [usStrategy, setUsStrategy] = useState("");
    const [opponentOpen, setOpponentOpen] = useState(false);
    const [opponentStrategy, setOpponentStrategy] = useState("");
    const [activeTeam, setActiveTeam] = useState<"us" | "opponent" | "">("");
    const [location, setLocation] = useState<{ x: number; y: number } | {}>({});
    const [is50Side, setIs50Side] = useState<string>("");
    const [isIn50, setIsIn50] = useState<boolean>(false);

    const handlePress = (e: GestureResponderEvent) => {
        if (!activeTeam) return;

        const { pageX, pageY } = e.nativeEvent;
        const strategy = activeTeam === "us" ? usStrategy : opponentStrategy;
        if (!strategy) return;

        // Calculate coordinates relative to the field
        const parentRelativeX = pageX - fieldPosition.x;
        const parentRelativeY = pageY - fieldPosition.y;

        setLocation({ x: parentRelativeX, y: parentRelativeY });
        setIsIn50(false);
        setIs50Side("");

        handleSubmit(parentRelativeX, parentRelativeY, "", false);
    };

    const handleSubmit = (x: number, y: number, is50Side: string, isIn50: boolean) => {
        const newClickData = {
            locationX: x,
            locationY: y,
            is50Side,
            isIn50,
            team: activeTeam,
            strategy: activeTeam === "us" ? usStrategy : opponentStrategy,
        };
        setClickData(newClickData);
        console.log("submitted data", newClickData);
    };

    const measureField = () => {
        if (fieldRef.current) {
            fieldRef.current.measure((x, y, width, height, pageX, pageY) => {
                setFieldPosition({ x: pageX, y: pageY });
            });
        }
    };

    return (
        <View className="flex-1">
            <ImageBackground
                source={{ uri: "https://wallpapers.com/images/hd/best-football-background-vkr4qy2utkrsn5rj.jpg" }}
                className="flex-1"
            >
                <SafeAreaView className="flex-1 items-center justify-between p-4">
                    <View className="w-full flex-row justify-between mb-4">
                        <View className="w-[48%]">
                            <DropDownPicker
                                open={usOpen}
                                value={usStrategy}
                                items={strategyOptions}
                                setOpen={setUsOpen}
                                setValue={setUsStrategy}
                                onOpen={() => {
                                    setActiveTeam("us");
                                    setOpponentStrategy("");
                                }}
                                setItems={() => { }}
                                zIndex={1000}
                                placeholder="US Strategy"
                            />
                        </View>
                        <View className="w-[48%]">
                            <DropDownPicker
                                open={opponentOpen}
                                value={opponentStrategy}
                                items={strategyOptions}
                                setOpen={setOpponentOpen}
                                setValue={setOpponentStrategy}
                                onOpen={() => {
                                    setActiveTeam("opponent");
                                    setUsStrategy("");
                                }}
                                setItems={() => { }}
                                zIndex={500}
                                placeholder="Opponent Strategy"
                            />
                        </View>
                    </View>
                    <TouchableWithoutFeedback onPress={handlePress}>
                        <View
                            ref={fieldRef}
                            onLayout={measureField}
                            className="w-[80%] h-[80%] bg-green-600 rounded-[120%] relative border overflow-hidden"
                        >
                            <LeftBox
                                setLocation={setLocation}
                                setIsIn50={setIsIn50}
                                setIs50Side={setIs50Side}
                                handleSubmit={handleSubmit}
                                fieldPosition={fieldPosition}
                            />
                            <View className="w-full h-full items-center justify-center">
                                <View className="w-[20%] h-[30%] border items-center justify-center">
                                    <View className="w-[40%] h-[40%] border rounded-full" />
                                </View>
                            </View>
                            <RightBox
                                setLocation={setLocation}
                                setIsIn50={setIsIn50}
                                setIs50Side={setIs50Side}
                                handleSubmit={handleSubmit}
                                fieldPosition={fieldPosition}
                            />
                            {"x" in location && "y" in location && (
                                <View
                                    style={{
                                        position: "absolute",
                                        width: 20,
                                        height: 20,
                                        borderRadius: 10,
                                        backgroundColor: "red",
                                        top: (location as { x: number; y: number }).y - 10,
                                        left: (location as { x: number; y: number }).x - 10,
                                    }}
                                />
                            )}
                        </View>
                    </TouchableWithoutFeedback>
                </SafeAreaView>
            </ImageBackground>
        </View>
    );
}