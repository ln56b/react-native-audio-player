import React from "react";
import { Tabs } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          tabBarStyle: styles.tabsContainer,
          tabBarItemStyle: styles.tabBarItem,
          tabBarIconStyle: styles.tabBarIcon,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            headerShown: false,
            tabBarLabel: ({ focused, color }) => (
              <Text
                style={[
                  styles.tabBarLabel,
                  { color: focused ? "#fff" : "#666" },
                ]}
              >
                Home
              </Text>
            ),
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name="home"
                size={25}
                color={focused ? "#fff" : "#666"}
                style={[
                  styles.tabBarIcon,
                  { color: focused ? "#fff" : "#666" },
                ]}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="library"
          options={{
            headerShown: false,
            tabBarLabel: ({ focused, color }) => (
              <Text
                style={[
                  styles.tabBarLabel,
                  { color: focused ? "#fff" : "#666" },
                ]}
              >
                Library
              </Text>
            ),
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name="library"
                size={25}
                color={focused ? "#fff" : "#666"}
                style={[
                  styles.tabBarIcon,
                  { color: focused ? "#fff" : "#666" },
                ]}
              />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  tabsContainer: {
    backgroundColor: "#000",
    paddingTop: 10,
    paddingBottom: 90,
    position: "absolute",
    overflow: "hidden",
    elevation: 5,
    zIndex: 5,
    borderTopWidth: 1,
  },
  tabBarItem: {
    flex: 1,
    height: 65,
    justifyContent: "center",
    alignItems: "center",
  },
  tabBarIcon: {
    width: 25,
    height: 25,
    marginTop: 5,
  },
  tabBarLabelStyle: {
    marginTop: 5,
    fontSize: 14,
    fontWeight: "600",
  },
  tabBarLabel: {
    marginTop: 5,
    fontSize: 14,
    fontWeight: "600",
  },
});
