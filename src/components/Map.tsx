import React from "react";
import { StyleSheet, View } from "react-native";
import MapView, { UrlTile, Marker, PROVIDER_DEFAULT } from "react-native-maps";

type Props = {
  latitude: number;
  longitude: number;
  title?: string;
};

export const Map: React.FC<Props> = ({ latitude, longitude, title }) => {
  return (
    <View style={styles.container}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        provider={null} // ✅ Disable Google Maps provider
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* OpenStreetMap */}
        <UrlTile
          urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          
        />

        <Marker coordinate={{ latitude, longitude }} title={title} />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    height: 160,
    borderRadius: 14,
    overflow: "hidden",
  },
});
