import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { MusicInfo } from "../interfaces/music";
import { Ionicons } from "@expo/vector-icons";

interface SongProps {
  song: MusicInfo;
  active: boolean;
  toggleSelectedSong: (id: number) => void;
}

export default function Song({ song, active, toggleSelectedSong }: SongProps) {
  return (
    <TouchableWithoutFeedback onPress={() => {}}>
      <View style={styles.songContainer}>
        <View style={styles.coverContainer}>
          <Image source={{ uri: song.coverUrl }} style={styles.songImage} />
        </View>

        <View style={styles.songContainer}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[styles.title, active && { color: "rgb(94, 185, 86)" }]}
          >
            {song.trackName}
          </Text>

          <View style={styles.authorContainer}>
            <Ionicons name="person" size={14} color="rgb(175, 175, 175)" />
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={styles.subtitle}
            >
              Author: {song.authorName}
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => toggleSelectedSong(song.id)}>
          <Ionicons
            name="ellipsis-horizontal"
            size={22}
            color="rgb(203, 203, 203)"
          />
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  songContainer: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderBottomWidth: 1,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  coverContainer: {
    width: 60,
    height: 60,
    borderRadius: 3,
    backgroundColor: "rgb(30, 30, 30)",
  },
  songImage: {
    width: 60,
    height: 60,
    borderRadius: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "500",
    color: "rgb(228, 228, 228)",
  },
  authorContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "rgb(203, 203, 203)",
  },
  musicInfoContainer: {
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 5,
    justifyContent: "center",
  },
});
