import React, { useState } from "react";
import {
    Pressable,
    View,
    type GestureResponderEvent,
    type LayoutChangeEvent,
    type LayoutRectangle,
} from "react-native";

interface LeftBoxProps {
    setLocation: (location: { x: number; y: number }) => void;
    setIsIn50: (isIn50: boolean) => void;
    setIs50Side: (side: string) => void;
    handleSubmit: (x: number, y: number, is50Side: string, isIn50: boolean) => void;
    fieldPosition: { x: number; y: number };
}

const LeftBox: React.FC<LeftBoxProps> = ({
    setLocation,
    setIsIn50,
    setIs50Side,
    handleSubmit,
    fieldPosition,
}) => {
    const [layout, setLayout] = useState<LayoutRectangle | null>(null);

    const handlePress = (event: GestureResponderEvent): void => {
        if (!layout) return;

        const { locationX, locationY, pageX, pageY } = event.nativeEvent;
        const { height, width } = layout;

        const radius = height / 2;
        const centerX = width - radius;
        const centerY = radius;

        const distance = Math.sqrt(
            Math.pow(locationX - centerX, 2) + Math.pow(locationY - centerY, 2)
        );

        // Adjust coordinates to be relative to the parent field
        const parentRelativeX = pageX - fieldPosition.x;
        const parentRelativeY = pageY - fieldPosition.y;

        setLocation({ x: parentRelativeX, y: parentRelativeY });
        const isIn50 = distance <= radius;
        const is50Side = isIn50 ? "left" : "";

        setIsIn50(isIn50);
        setIs50Side(is50Side);

        handleSubmit(parentRelativeX, parentRelativeY, is50Side, isIn50);

        console.log(isIn50 ? "Left box pressed (inside the curve)" : "Pressed outside the left curve");
    };

    const handleLayout = (event: LayoutChangeEvent): void => {
        setLayout(event.nativeEvent.layout);
    };

    return (
        <View className="h-full w-1/2 items-start justify-center absolute top-0 left-0">
            <Pressable onPress={handlePress} onLayout={handleLayout} className="w-[50%] h-[70%]">
                <View
                    className="w-full h-full rounded-tr-full rounded-br-full border-2 border-blue-600"
                    pointerEvents="none"
                />
            </Pressable>
        </View>
    );
};

export default LeftBox;