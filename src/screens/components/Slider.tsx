import { View, Text } from 'react-native'
import React from 'react'
import { hp, wp } from '../../utils/dimension'

const Slider = ({style}:any) => {
  return (
    <View style={{
          height: hp(2),
          width: '90%',
          backgroundColor: 'rgba(211, 210, 210, 1)',
        //   borderWidth:1,
          borderRadius: 20,
          alignSelf:'center',
          marginTop:10
        }}>
     <View style={[{width:'33.3%',height:hp(2),backgroundColor:'rgba(243, 117, 117, 1)',borderRadius:20},style]}></View> 
    </View>
  )
}

export default Slider