import { View, Text, Modal, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { hp, wp } from '../../utils/dimension'

const SignupSucessModal = ({visible,onClose}:any) => {
    useEffect(() => {
  let timer: NodeJS.Timeout;

  if (visible) {
    timer = setTimeout(() => {
      onClose();
    }, 3000);
  }

  return () => {
    if (timer) clearTimeout(timer); // cleanup
  };
}, [visible]);

  return (
    <View style={{flex:1}}>
      <Modal
      animationType='slide'
      visible={visible}
      onRequestClose={onClose}
      transparent>
        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
            <View style={{padding:10,backgroundColor:'white',elevation:10,borderRadius:20}}>
                <Text style={{fontFamily:'Poppins-SemiBold',fontSize:18,color:"black",alignSelf:'center',textAlign:'center'}}>{`Sign Up \n Successfull`} </Text>
                <Image source={require('../../assets/Profile.png')} style={{height:hp(10),width:wp(22),resizeMode:'cover',alignSelf:'center',marginVertical:10}}/>
                <Text style={{fontFamily:'Poppins-Regular',fontSize:12,color:"black",textAlign:'center'}}>{`Lorem ipsum dolor sit amet pretium \n cras id dui pellentesque ornare.\n Quisque malesuada.`} </Text>
            </View>
        </View>
      </Modal>
    </View>
  )
}

export default SignupSucessModal