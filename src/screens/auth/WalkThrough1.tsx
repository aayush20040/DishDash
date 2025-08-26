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
import AppStatusBar from "../components/AppStatusBar";
const WalkThrough1: React.FC = ({ navigation }: any) => {
  const { colors, images }: any = useTheme();

  const dispatch = useDispatch();

  return (
    <SolidView
    view={
      <View style={{flex:1}}>
        <AppStatusBar/>
        
        <View style={{ flex: 1, alignItems: 'center', paddingTop:hp(5) }}>
          <Text style={{ color: colors?.text, fontSize: hp(2.4), alignSelf: 'flex-start', paddingVertical: 10, paddingHorizontal: 30, fontFamily: 'Poppins-SemiBold' }}>Get inspired</Text>
          <Text style={{ color: colors?.text, fontSize: hp(1.25), alignSelf: 'flex-start', paddingHorizontal: 30, fontFamily: 'Poppins-Regular', paddingBottom: hp(3) }}>Get inspired with our daily recipe recommendations.</Text>

          <ImageBackground source={images.walkthrough2} style={{ height: '100%', width: '100%', borderRadius: 20 }}>
            <LinearGradient
              colors={["white", "transparent","transparent","transparent" ,"transparent","transparent","black","rgba(255,255,255,0.8)","white","white"]}
              style={[styles.gradient, { height: hp(100), width: wp(100) }]}
              start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}
            >

            </LinearGradient>
          </ImageBackground>
          <View style={{ justifyContent: 'center',borderWidth:1, paddingVertical:hp(0.9), width: '55%', borderRadius: 20,borderColor:'white',elevation:20,backgroundColor:'rgba(255,255,255,0.1)', position: "absolute", left: wp(25), bottom: hp(2) }}>
            <Text style={{ fontSize: 20,textAlign:'center',color:'#191818ff',fontFamily:'Poppins-SemiBold' }} onPress={() => navigation.navigate(AppRoutes.WalkThrough2)}>Continue</Text>
          </View>
        </View>
      </View>
    }
    />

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
export default WalkThrough1;






// import { View, Text, Image, ImageBackground } from 'react-native'
// import React from 'react'
// import LinearGradient from 'react-native-linear-gradient'
// import { useTheme } from '@react-navigation/native';
// import { hp, wp } from '../../utils/dimension';

// const WalkThrough1 = () => {
//   const { colors, images }: any = useTheme();
//   return (
//     // <View style={{flex:1, justifyContent:'center', alignItems:'center', }}>
//     {/* <ImageBackground source={images?.walkthrough1} style={{height:hp(40), width:wp(90)}}> */}
//      <LinearGradient colors={['rgba(32, 24, 24, 1)', 'rgba(96, 26, 26, 1)']} start={{x:0,y:0}} end={{x:1, y:1}}>
//      </LinearGradient>

//     {/* </ImageBackground> */}
//     // </View>
//   )
// }

// export default WalkThrough1



// import { View, Text, Image, ImageBackground } from 'react-native'
// import React from 'react'
// import LinearGradient from 'react-native-linear-gradient'
// import { useTheme } from '@react-navigation/native';
// import { hp, wp } from '../../utils/dimension';

// const WalkThrough1 = () => {
//   const { colors, images }: any = useTheme();
//   return (
//       <ImageBackground source={images?.walkthrough1} style={{height:100, width:200}}>
//      <LinearGradient colors={['rgba(32, 24, 24, 1)', 'rgba(96, 26, 26, 1)']} start={{x:0,y:0}} end={{x:1, y:1}} style={{flex:1}}>
//     </LinearGradient>

//       </ImageBackground>
//   )
// }

// export default WalkThrough1
