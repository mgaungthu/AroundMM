import React from "react";
import { WebView } from "react-native-webview";
import { StyleSheet, View } from "react-native";

type MapWebViewProps = {
  latitude: number;
  longitude: number;
  title: string;
};

const MapWebView: React.FC<MapWebViewProps> = ({ latitude, longitude, title }) => {
  const leafletHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
      <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
      <style>
        html, body, #map {
          height: 100%;
          width: 100%;
          margin: 0;
          padding: 0;
        }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        var map = L.map('map').setView([${latitude}, ${longitude}], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 30
        }).addTo(map);
        L.marker([${latitude}, ${longitude}]).addTo(map).bindPopup("${title}");
      </script>
    </body>
    </html>
  `;
  return (
    <View style={styles.container}>
      <WebView originWhitelist={['*']} source={{ html: leafletHtml }} style={styles.webview} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, height: 180, borderRadius: 12, overflow: "hidden" },
  webview: { flex: 1, width: "100%", height: "100%" },
});

export default MapWebView;