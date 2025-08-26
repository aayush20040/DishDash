import { View, Text, Pressable, ScrollView } from "react-native";
import React, { useState } from "react";
import SolidView from "../../components/SolidView";
import AppStatusBar from "../../components/AppStatusBar";
import { hp, wp } from "../../../utils/dimension";
import AppRoutes from "../../../routes/RouteKeys/appRoutes";
import ArrowGoBack from "../../components/ArrowGoBack";
import Slider from "../../components/Slider";
const CookLevel = ({navigation}) => {
  const[selected,setSelected]=useState()
  console.log(selected)
  return (
    <SolidView
      view={
        <ScrollView style={{ flex: 1 }}>
          <AppStatusBar />
          <ArrowGoBack/>
        <Slider  style={{ alignSelf: "flex-start" }}/>
          <View style={{ flex: 1, alignItems: "center", paddingTop: hp(3) }}>
            <View style={{ alignSelf: "flex-start" }}>
              <Text
                style={{
                  fontFamily: "Poppins-SemiBold",
                  fontSize: 20,
                  textAlign: "left",
                  paddingHorizontal: 10,
                }}
              >
                What is your cooking level?
              </Text>
              <Text
                style={{
                  fontFamily: "Poppins-Regular",
                  fontSize: 13,
                  textAlign: "left",
                  paddingHorizontal: 10,
                }}
              >
                Please select you cooking level for a better recommendations.
              </Text>
            </View>
            <Pressable
            hitSlop={10}
            onPress={()=>setSelected('Novice')}
             style={{
                  borderWidth: 1.4,
                  width: "85%",
                  borderRadius: 20,
                  marginVertical: 15,
                  borderColor: selected === 'Novice' ? "#EC888D" :  "#ffeaecff",
                     paddingVertical:3
                }}>
              
                <Text
                  style={{
                    fontFamily: "Poppins-SemiBold",
                    fontSize: 20,
                    paddingHorizontal: 10,
                  }}
                >
                  Novice
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    paddingHorizontal: 10,
                    fontFamily: "Poppins-Regular",
                  }}
                >
                  Lorem ipsum dolor sit amet consectetur. Auctor pretium cras id
                  dui pellentesque ornare. Quisque malesuada netus pulvinar diam
                </Text>
            </Pressable>
            <Pressable
             onPress={() => setSelected('Intermediate')}
              style={{
                borderWidth: 1.4,
                width: "85%",
                borderRadius: 20,
                marginVertical: 15,
              borderColor: selected === 'Intermediate' ? "#EC888D" :  "#ffeaecff",
                 paddingVertical:3
              }}
            >
              <Text
                style={{
                  fontFamily: "Poppins-SemiBold",
                  fontSize: 20,
                  paddingHorizontal: 10,
                }}
              >
                Intermediate
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  paddingHorizontal: 10,
                  fontFamily: "Poppins-Regular",
                }}
              >
                Lorem ipsum dolor sit amet consectetur. Auctor pretium cras id
                dui pellentesque ornare. Quisque malesuada netus pulvinar diam
              </Text>
            </Pressable>
            <Pressable
            onPress={() => setSelected('Advanced')}
              style={{
                borderWidth: 1.4,
                width: "85%",
                borderRadius: 20,
                marginVertical: 15,
                   paddingVertical:3,
               borderColor: selected === 'Advanced' ? "#EC888D" :  "#ffeaecff"
              }}
            >
              <Text
                style={{
                  fontFamily: "Poppins-SemiBold",
                  fontSize: 20,
                  paddingHorizontal: 10,
                }}
              >
                Advanced
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  paddingHorizontal: 10,
                  fontFamily: "Poppins-Regular",
                }}
              >
                Lorem ipsum dolor sit amet consectetur. Auctor pretium cras id
                dui pellentesque ornare. Quisque malesuada netus pulvinar diam
              </Text>
            </Pressable>

            <Pressable
             onPress={() => setSelected('Professional')}
              style={{
                borderWidth:1.4,
                width: "85%",
                borderRadius: 20,
                marginVertical: 15,
                borderColor: selected === 'Professional' ? "#f84a53ff" : "#ffeaecff",
                paddingVertical:3
              }}
            >
              <Text
                style={{
                  fontFamily: "Poppins-SemiBold",
                  fontSize: 20,
                  paddingHorizontal: 10,
                }}
              >
                Professional
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  paddingHorizontal: 10,
                  fontFamily: "Poppins-Regular",
                }}
              >
                Lorem ipsum dolor sit amet consectetur. Auctor pretium cras id
                dui pellentesque ornare. Quisque malesuada netus pulvinar diam
              </Text>
            </Pressable>
            <Text onPress={()=>navigation.navigate(AppRoutes.Prefrences)}style={{overflow:'hidden',width:'80%',textAlign:'center',paddingVertical:12,borderRadius:20,backgroundColor:'#e3585fff',fontSize:18,marginBottom:10,color:'white',elevation:25}}>Continue</Text>

          
          </View>
        </ScrollView>
      }
    />
  );
};

export default CookLevel;
