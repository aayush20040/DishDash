import { View, Text, Pressable, Image } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { hp, wp } from '../../utils/dimension';

const ArrowGoBack = () => {
    const navigation = useNavigation();
  return (
    <View>
        <Pressable hitSlop={10} onPress={()=>navigation.goBack()}>
        <Image source={require('../../assets/arrow.png')} style={{height:30,width:30,resizeMode:'contain',marginLeft:wp(5),marginTop:hp(1)}}/>
        </Pressable>
      
    </View>
  )
}

export default ArrowGoBack