import React, { useState } from "react";
import {
    Pressable,
    View,
    type GestureResponderEvent,
    type LayoutChangeEvent,
    type LayoutRectangle,
} from "react-native";

interface RightBoxProps {
    setLocation: (location: { x: number; y: number }) => void;
    setIsIn50: (isIn50: boolean) => void;
    setIs50Side: (side: string) => void;
    handleSubmit: (x: number, y: number, is50Side: string, isIn50: boolean) => void;
}

const RightBox: React.FC<RightBoxProps> = ({ setLocation, setIsIn50, setIs50Side, handleSubmit }) => {
    const [layout, setLayout] = useState<LayoutRectangle | null>(null);

    const handlePress = (event: GestureResponderEvent): void => {
        if (!layout) return;

        const { locationX, locationY } = event.nativeEvent;
        const { height, width } = layout;

        const radius = height / 2;
        const centerX = radius; // Circle center on the left side of the half box
        const centerY = radius;

        const distance = Math.sqrt(
            Math.pow(locationX - centerX, 2) + Math.pow(locationY - centerY, 2)
        );

        setLocation({ x: locationX, y: locationY });
        const isIn50 = distance <= radius;
        const is50Side = isIn50 ? "right" : "";

        setIsIn50(isIn50);
        setIs50Side(is50Side);

        handleSubmit(locationX, locationY, is50Side, isIn50);

        console.log(isIn50 ? "Right box pressed (inside the curve)" : "Pressed outside the right curve");
    };

    const handleLayout = (event: LayoutChangeEvent): void => {
        setLayout(event.nativeEvent.layout);
    };

    return (
        <View className="h-full w-1/2 items-end justify-center absolute top-0 right-0">
            <Pressable
                onPress={handlePress}
                onLayout={handleLayout}
                className="w-[50%] h-[70%]"
            >
                <View
                    className="w-full h-full rounded-tl-full rounded-bl-full border-2 border-red-500"
                    pointerEvents="none"
                />
            </Pressable>
        </View>
    );
};

export default RightBox;