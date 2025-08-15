import CenterBox from "@/components/helpers/CenterBox";
import LeftBox from "@/components/helpers/LeftBox";
import RightBox from "@/components/helpers/RightBox";
import { useState } from "react";
import { GestureResponderEvent, ImageBackground, TouchableWithoutFeedback, View } from "react-native";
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

    const strategyOptions = [
        { label: "Select Strategy", value: "" },
        { label: "Attack", value: "attack" },
        { label: "Defend", value: "defend" },
        { label: "Counter", value: "counter" },
        { label: "Press", value: "press" },
        { label: "Hold", value: "hold" },
    ];

    // Dropdown state
    const [usOpen, setUsOpen] = useState(false);
    const [usStrategy, setUsStrategy] = useState("");

    const [opponentOpen, setOpponentOpen] = useState(false);
    const [opponentStrategy, setOpponentStrategy] = useState("");

    // Track which team is active for the next click
    const [activeTeam, setActiveTeam] = useState<"us" | "opponent" | "">("");

    // Track click location and 50-yard info
    const [location, setLocation] = useState<{ x: number; y: number } | {}>({});
    const [is50Side, setIs50Side] = useState<string>("");
    const [isIn50, setIsIn50] = useState<boolean>(false);

    const handlePress = (e: GestureResponderEvent) => {
        if (!activeTeam) return; // Ignore click if no team selected

        const { locationX, locationY } = e.nativeEvent;
        const strategy = activeTeam === "us" ? usStrategy : opponentStrategy;

        if (!strategy) return; // Ignore click if no strategy selected

        // Update location for clicks outside LeftBox/RightBox
        setLocation({ x: locationX, y: locationY });
        setIsIn50(false);
        setIs50Side("");

        // Only call handleSubmit for clicks outside LeftBox/RightBox
        handleSubmit(locationX, locationY, "", false);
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

    return (
        <View className="flex-1">
            <ImageBackground source={{ uri: "https://wallpapers.com/images/hd/best-football-background-vkr4qy2utkrsn5rj.jpg" }} className="flex-1">

                <SafeAreaView className="flex-1 items-center justify-between p-4">
                    {/* Dropdowns */}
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
                    {/* Touchable Area */}
                    <TouchableWithoutFeedback onPress={handlePress}>
                        <View className="w-[80%] h-[80%] bg-green-600 rounded-[120%] relative border overflow-hidden">
                            <LeftBox setLocation={setLocation} setIsIn50={setIsIn50} setIs50Side={setIs50Side} handleSubmit={handleSubmit} />
                            <CenterBox />
                            <RightBox setLocation={setLocation} setIsIn50={setIsIn50} setIs50Side={setIs50Side} handleSubmit={handleSubmit} />
                        </View>
                    </TouchableWithoutFeedback>
                </SafeAreaView>
            </ImageBackground>
        </View>
    );
}