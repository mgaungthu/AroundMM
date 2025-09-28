import React, { useState } from "react";
import { View, Image, Pressable } from "react-native";
import ImageViewing from "react-native-image-viewing";

interface Props {
  images: string[];
}

export const Gallery: React.FC<Props> = ({ images }) => {
  const [visible, setVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <View style={{ flexDirection: "row", gap: 12, flexWrap: "wrap" }}>
      {images.map((uri, i) => (
        <Pressable
          key={i}
          onPress={() => {
            setSelectedIndex(i);
            setVisible(true);
          }}
        >
          <Image
            source={{ uri }}
            style={{
              width: i % 3 === 0 ? 360 : 110,
              height: i % 3 === 0 ? 140 : 90,
              borderRadius: 12,
            }}
            resizeMode="cover"
          />
        </Pressable>
      ))}

      <ImageViewing
        images={images.map((uri) => ({ uri }))}
        imageIndex={selectedIndex}
        visible={visible}
        onRequestClose={() => setVisible(false)}
      />
    </View>
  );
};