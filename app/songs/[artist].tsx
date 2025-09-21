import { View, StyleSheet, Text, ScrollView, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";

// Dummy song data for each artist (you can replace with API later)
const songsData: Record<string, { title: string; cover: string }[]> = {
  "eric-clapton": [
    { title: "Tears in Heaven", cover: "https://i.scdn.co/image/ab67616d0000b273b7d4f3b7d4f3b7d4f3b7d4f3" },
    { title: "Layla", cover: "https://i.scdn.co/image/ab67616d0000b273c4a8f3c4a8f3c4a8f3c4a8f3c" },
  ],
  adele: [
    { title: "Someone Like You", cover: "https://i.scdn.co/image/ab67616d0000b273d5b8f3d5b8f3d5b8f3d5b8f3" },
    { title: "Hello", cover: "https://i.scdn.co/image/ab67616d0000b273e6c8f3e6c8f3e6c8f3e6c8f3e" },
  ],
  "michael-jackson": [
    { title: "Heal the World", cover: "https://i.scdn.co/image/ab67616d0000b273f7d8f3f7d8f3f7d8f3f7d8f3f" },
    { title: "Earth Song", cover: "https://i.scdn.co/image/ab67616d0000b273a1a8f3a1a8f3a1a8f3a1a8f3a" },
  ],
  // Add more artists...
};

export default function SongsScreen() {
  const router = useRouter();
  const { artist } = useLocalSearchParams<{ artist: string }>();

  const songs = songsData[artist || ""] || [];

  const handleBack = () => {
    router.back();
  };

  const handleSongPress = (songTitle: string) => {
    router.push(`/player/${artist}/${encodeURIComponent(songTitle)}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.navSection}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Songs</Text>
      </View>

      {/* Song List */}
      <ScrollView contentContainerStyle={styles.songsContainer}>
        {songs.map((song, index) => (
          <TouchableOpacity
            key={index}
            style={styles.songCard}
            onPress={() => handleSongPress(song.title)}
          >
            <Image source={{ uri: song.cover }} style={styles.songImage} contentFit="cover" />
            <View style={styles.overlay} />
            <Text style={styles.songTitle}>{song.title}</Text>
          </TouchableOpacity>
        ))}

        {songs.length === 0 && (
          <Text style={styles.noSongs}>No songs found for this artist.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#8B4513",
  },
  navSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#A0522D",
  },
  backButton: {
    backgroundColor: "#8B4513",
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  songsContainer: {
    padding: 20,
  },
  songCard: {
    backgroundColor: "#8B4513",
    borderRadius: 15,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#D2B48C",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  songImage: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  songTitle: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 10,
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  noSongs: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginTop: 40,
  },
});
