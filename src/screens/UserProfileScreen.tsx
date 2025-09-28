import { View, Text, Pressable, StyleSheet, Image } from "react-native";
import { useAuth } from "@/context/AuthContext";
import { ThemedText } from "@/components/ThemedText";

export default function UserProfileScreen({ navigation }) {
  const { MakeLogout, user } = useAuth();




  const handleLogout = async () => {
    await MakeLogout();
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        {user?.image ? (
          <Image source={{ uri: user.image }} style={styles.profileImage} />
        ) : (
          <View style={[styles.profileImage, styles.placeholderImage]} />
        )}
        <View style={styles.infoRow}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{user?.firstname} {user?.lastname}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.infoRow}>
          <Text style={styles.label}>Username:</Text>
          <Text style={styles.value}>@{user?.username}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{user?.email}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>{user?.phone_code} {user?.phone}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.infoRow}>
          <Text style={styles.label}>Country:</Text>
          <Text style={styles.value}>{user?.country}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.infoRow}>
          <Text style={styles.label}>Joined:</Text>
          <Text style={styles.value}>{user?.joined_at ? new Date(user.joined_at).toLocaleDateString() : ""}</Text>
        </View>
      </View>
      <Pressable style={styles.button} onPress={() => handleLogout()}>
        <ThemedText style={styles.buttonText}>Logout</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  profileCard: {
    backgroundColor: "white",
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 32,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#ddd",
    marginBottom: 24,
    backgroundColor: "#e0e0e0",
  },
  placeholderImage: {
    justifyContent: "center",
    alignItems: "center",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 8,
  },
  label: {
    fontWeight: "700",
    color: "#888",
    fontSize: 16,
  },
  value: {
    fontWeight: "600",
    color: "#222",
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    width: "100%",
  },
  button: {
    backgroundColor: "#ff3b30",
    paddingVertical: 14,
    borderRadius: 4,
    width: "100%",
    marginTop: 24,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
