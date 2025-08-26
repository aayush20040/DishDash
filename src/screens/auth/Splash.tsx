import React, { useEffect } from "react";
import { View, StyleSheet, Image, useColorScheme, Text } from "react-native";
import { useSelector } from "react-redux";
import { useNavigation, useTheme } from "@react-navigation/native";
import AppRoutes from "../../routes/RouteKeys/appRoutes";
import { hp, wp } from "../../utils/dimension";

const Splash: React.FC = () => {
  const auth = useSelector((state: any) => state.userData.auth);
  const { colors, images }:any = useTheme();
  const navigation: any = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      auth
        ? navigation.replace(AppRoutes.NonAuthStack)
        : navigation.replace(AppRoutes.WalkThrough1);
    }, 3000);
  }, []);

  return (
    <View style={[style.parent, { backgroundColor: colors.SplashColor }]}>
      <Image source={images.logo} style={style.image} />
      <Text style={{fontSize:45,color:'white',textAlign:'center',fontFamily:'Poppins-SemiBolds'}}>DishDash</Text>
    </View>
  );
}
const style = StyleSheet.create({
  parent: {
    flex: 1,
    justifyContent: "center",
    flexDirection:'column',
  },
  image: {
   height:hp(19),
   width:wp(40),
    resizeMode: "contain",
    alignSelf: "center",
  },
});
export default Splash;
