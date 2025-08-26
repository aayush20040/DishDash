import { useNavigation, useTheme } from "@react-navigation/native";
import React, { useContext, useEffect } from "react";
import { View, StyleSheet, Text, Pressable, Image, ImageBackground ,useColorScheme} from "react-native";
import { useDispatch } from "react-redux";
import { LocalizationContext } from "../../localization/localization";
import { setAuth } from "../../redux/Reducers/userData";
import AppRoutes from "../../routes/RouteKeys/appRoutes";
import SolidBtn from "../components/SolidBtn";
import SolidView from "../components/SolidView";
import AppUtils from "../../utils/appUtils";
import { hp, wp } from "../../utils/dimension";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ArrowGoBack from "../components/ArrowGoBack";
import AppStatusBar from "../components/AppStatusBar";
const WalkThrough2: React.FC = ({ navigation }: any) => {
  const { colors, images }: any = useTheme();
const dark=useColorScheme();

  const dispatch = useDispatch();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1,paddingTop:hp(4) }}>
        <AppStatusBar/>
       <ArrowGoBack/>
        <View style={{ flex: 1, alignItems: 'center', }}>
          <Text style={{ color: colors?.text, fontSize: hp(2.4), alignSelf: 'flex-start', paddingVertical: 10, paddingHorizontal: 30, fontFamily: 'Poppins-SemiBold' }}>Get an increase your skills</Text>
          <Text style={{ color: colors?.text, fontSize: hp(1.20), alignSelf: 'flex-start', paddingHorizontal: 30, fontFamily: 'Poppins-Regular', paddingBottom: hp(3) }}>"Learn essential cooking techniques at your own pace.</Text>

          <ImageBackground source={images.walkthrough1} style={{ height: '100%', width: '100%', borderRadius: 20 }}>
            <LinearGradient
              colors={["white", "transparent","transparent","transparent" ,"transparent","transparent","rgba(255,255,255,0.8)","rgba(255,255,255,0.8)","white","white"]}
              style={[styles.gradient, { height: hp(100), width: wp(100) }]}
              start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}
            >

            </LinearGradient>
          </ImageBackground>
          <View style={{ justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.7)', paddingVertical:hp(0.9), width: '55%', borderRadius: 20, position: "absolute", left: wp(25), bottom: hp(2) }}>
            <Text style={{ fontSize: 20,textAlign:'center',color:'#191818ff',fontFamily:'Poppins-SemiBold' }} onPress={() => navigation.navigate(AppRoutes.OnBoarding)}>Continue</Text>
          </View>
        </View>

      </SafeAreaView>
    </SafeAreaProvider >

  )
}


const styles = StyleSheet.create({
  parent: {
    flex: 1,
    justifyContent: "center",
  },
  image: {
    flex: 1,
    resizeMode: "cover",
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
  },
});
export default WalkThrough2;
