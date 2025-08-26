import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
const LightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "white",
    text: "black",
    SplashColor:'#fd5d69',
  },
  images: {
    logo: require("../assets/logo.png"),
    walkthrough1:require("../assets/walkthrough1.png"),
    walkthrough2:require('../assets/walkthrough2.png')
  },
};

const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "black",
    text: "white",
    SplashColor:'#fd5d69',
  },
  images: {
    logo: require("../assets/logo.png"),
    walkthrough1:require("../assets/walkthrough1.png"),
    walkthrough2:require('../assets/walkthrough2.png')
  },
};
export { LightTheme, DarkTheme };
