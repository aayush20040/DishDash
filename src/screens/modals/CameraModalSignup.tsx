import { View, Text, Image, Modal, Pressable,StyleSheet } from "react-native";
import React, { useState } from "react";
import ImagePicker from "react-native-image-crop-picker";
import { BlurView } from "@react-native-community/blur";
import { useDispatch } from "react-redux";
import { setImage } from "../../redux/Reducers/userData";
const CameraModalSignup = ({visible,onClose,setImageUri }:any) => {
  const crossImage = require("../../assets/Cross.png");
  const Camera = require("../../assets/Camera.png");
  const Gallary = require("../../assets/Gallary.png");
  const dispatch = useDispatch()
  console.log(visible,"visible");
 const imagePicker = () => {
  ImagePicker.openPicker({
    width: 500,
    height: 500,
    cropping: true,
    freeStyleCropEnabled:true
  }).then(image => {
    console.log('Selected image:', image);
    onClose();
    setImageUri(image.path);
    dispatch(setImage(image.path))
  
         
  }).catch(error => {
    console.log('Image picking cancelled or failed:', error);
  });
};

  return (
    
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={onClose}
      >
        <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center",backgroundColor:"rgba(0,0,0,0.5)" }}
        >
          <View style={{ width: "90%", backgroundColor: "white",borderRadius:20,borderWidth:1.5,borderColor:'rgba(229, 134, 134, 1)' }}>
            <View
              style={{ justifyContent: "space-around", alignItems: "center",flexDirection:'row',paddingVertical:30 }} >
              <View style={{ height: 26, width: 26 }}></View>
              <Text style={{ fontSize: 18, fontFamily: "Poppins-Regular" }}>
                Upload Picture </Text>
                <Pressable onPress={()=>onClose()}>
                <Image source={crossImage}
                  style={{ height: 26, width: 26, resizeMode: "contain", }}
                />
                </Pressable>
            </View>
            <View style={{flexDirection:'row',justifyContent:'space-around',}}>
                <Pressable>
              <Image
                source={Camera}
                style={{ height: 73, width: 73, resizeMode: "contain" }}
              /></Pressable>
              <Pressable onPress={imagePicker}>
              <Image
                source={Gallary}
                style={{ height: 73, width: 73, resizeMode: "contain" }}
              /></Pressable>
            </View>
            <View style={{flexDirection:'row',justifyContent:'space-around',paddingVertical:10}}>
              <Text style={{fontSize:14,fontFamily:'Poppins-Regular'}}>Camera</Text>

              <Text style={{fontSize:14,fontFamily:'Poppins-Regular'}}>Gallary</Text>
            </View>
          </View>
        </View>
      </Modal>
 
  );
};

export default CameraModalSignup;
