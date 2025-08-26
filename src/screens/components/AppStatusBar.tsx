import React from "react";
import { StatusBar, useColorScheme } from "react-native";

const AppStatusBar = () => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === "dark";

  return (
    <>
    <StatusBar
      barStyle={isDarkMode ? "light-content" : "dark-content"}
    />
    </>
  );
};

export default AppStatusBar;