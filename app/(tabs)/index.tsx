import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatTime } from "../../utils/time-utils";
import { useEffect, useMemo, useState } from "react";
import { MusicInfo } from "../../interfaces/music";
import Song from "../../components/song";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [musicData, setMusicData] = useState<MusicInfo[]>([]);
  const [playedSong, setPlayedSong] = useState<MusicInfo | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const totalTime = useMemo(
    () => formatTime(musicData.reduce((acc, curr) => acc + curr.duration, 0)),
    [musicData]
  );

  useEffect(() => {
    fetchMusicData();
    console.log("musicData", musicData);
  }, []);

  useEffect(() => {
    if (musicData.length > 0) {
      setPlayedSong(musicData[0]);
    }
  }, [musicData]);

  const fetchMusicData = async () => {
    setIsLoading(true);

    try {
      console.log(`${process.env.EXPO_PUBLIC_API_URL}/tracks`);
      const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/tracks`);
      const data = await response.json();
      setMusicData(data);
    } catch (error) {
      console.error("Error fetching music data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayButtonClick = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        <LinearGradient
          colors={["rgba(172, 124, 22, 0.83)", "rgb(0, 0, 0)"]}
          style={styles.gradientContainer}
        >
          <View style={styles.absoluteTopContainer}>
            <View style={styles.headerContainer}>
              <Text style={styles.headerText}>Morning playlist</Text>
              <Text style={styles.headerIcon}>🌞</Text>
            </View>

            <View style={styles.subHeaderContainer}>
              <Ionicons
                name="musical-notes"
                size={18}
                color="rgb(203, 203, 203)"
              />
              <Text style={styles.subHeaderText}>
                Total songs: {musicData.length}
              </Text>
              <Ionicons
                name="time"
                size={18}
                color="rgb(203, 203, 203)"
                style={styles.secondSubHeaderIcon}
              />
              <Text style={styles.subHeaderText}>
                Total duration: {totalTime}
              </Text>
            </View>

            <View style={styles.musicPlayButtonsContainer}>
              <TouchableOpacity
                style={styles.musicShuffleButton}
                onPress={() => setIsShuffling((state) => !state)}
              >
                <Ionicons
                  name="shuffle"
                  size={40}
                  color={
                    isShuffling ? "rgb(107, 214, 74)" : "rgb(203, 203, 203)"
                  }
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.musicPlayButton}
                onPress={handlePlayButtonClick}
              >
                <Ionicons
                  style={[
                    styles.musicPlayButtonsIcon,
                    { left: isPlaying ? 0 : 2 },
                  ]}
                  name={isPlaying ? "pause" : "play"}
                  size={28}
                  color="black"
                />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.musicListContainer}>
          {isLoading ? (
            <ActivityIndicator size="large" color="rgb(203, 203, 203)" />
          ) : (
            <FlatList
              data={musicData}
              keyExtractor={(item: MusicInfo, index: number) =>
                index.toString()
              }
              renderItem={({
                item,
                index,
              }: {
                item: MusicInfo;
                index: number;
              }) => (
                <View>
                  <Song song={item} active={playedSong?.id === item.id} />
                </View>
              )}
            />
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "rgb(172, 125, 22)",
    position: "relative",
  },
  gradient: {
    flex: 1,
  },

  gradientContainer: {
    height: 210,
  },

  absoluteTopContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 5,
  },

  headerContainer: {
    flexDirection: "row",
    marginTop: 55,

    paddingHorizontal: 16,
    paddingTop: 16,
    paddingLeft: 20,
    paddingBottom: 4,
  },

  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  headerIcon: {
    position: "relative",
    top: -7,
    marginLeft: 15,
    fontSize: 32,
    color: "#fff",
  },

  subHeaderContainer: {
    paddingLeft: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },

  secondSubHeaderIcon: {
    position: "relative",
    marginLeft: 8,
  },

  subHeaderText: {
    fontSize: 16,
    color: "rgb(203, 203, 203)",
  },

  musicPlayButtonsContainer: {
    width: "100%",

    flexDirection: "row",
    display: "flex",
    justifyContent: "flex-end",

    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },

  musicPlayButtonsText: {
    fontSize: 16,
    color: "rgb(203, 203, 203)",
  },

  musicShuffleButton: {
    width: 60,
    height: 60,
    borderRadius: 90,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    marginRight: 9,
    marginTop: 2,
  },

  musicPlayButton: {
    width: 60,
    height: 60,
    borderRadius: 90,
    backgroundColor: "rgb(107, 214, 74)",
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
  },

  musicPlayButtonsIcon: {
    position: "relative",
    left: 2,
  },

  musicListContainer: {
    position: "relative",
    flex: 1,
    backgroundColor: "rgb(0, 0, 0)",
  },

  notificationModal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },

  notificationContainer: {
    height: 50,

    position: "absolute",
    bottom: 170,

    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    width: "100%",

    backgroundColor: "rgb(255, 255, 255)",
    borderRadius: 10,
    paddingVertical: 10,
  },

  notificationLink: {
    color: "rgb(94, 195, 64)",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 15,
  },

  notificationText: {
    fontSize: 16,
    marginLeft: 15,
  },
});
