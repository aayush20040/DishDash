
import { View, Text, TextInput, useColorScheme, Touchable, TouchableOpacity, Image, Pressable, Alert } from 'react-native'
import React, { useState, useEffect } from 'react'
import SolidView from '../components/SolidView'
import { hp, wp } from '../../utils/dimension'
import { useTheme } from '@react-navigation/native'
import AppRoutes from '../../routes/RouteKeys/appRoutes'
import AppUtils from '../../utils/appUtils'

const ForgotPasswordScreen = () => {
    const [email, setEmail] = useState('')

    return (

        <SolidView
            view={
                <View style={{ flex: 1, alignItems: 'center', paddingTop: hp(3) }}>
                    <Text style={{ color: 'rgba(245, 90, 90, 1)', fontFamily: 'Poppins-SemiBold', fontSize: 16, alignSelf: 'center' }}>Forgot Password</Text>

                    <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 18, fontFamily: 'Poppins-SemiBold', paddingTop: hp(10) }}>Hello there!</Text>

                    <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 12, fontFamily: 'Poppins-Regular', paddingTop: hp(1) }}>Enter your email address. We will send a code verification in the next step.</Text>

                    <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(4) }}>Email</Text>
                    <TextInput
                        placeholder='example@example.com'
                        value={email}
                        onChangeText={setEmail}
                        style={{ fontFamily: 'Poppins-Regular', color: 'white', width: '90%', alignSelf: 'center', backgroundColor: 'rgba(245, 90, 90, 0.7)', borderRadius: 20, paddingHorizontal: 20, }}
                        placeholderTextColor={"white"}
                    />
                    <View style={{justifyContent:'flex-end',flex:1,paddingBottom:10}}>
                    <Text style={{ fontFamily: 'Poppins-Regular', backgroundColor: 'rgba(245, 90, 90, 0.7)', color: 'white', paddingHorizontal: wp(25), paddingVertical: hp(1.5), borderRadius: 20, alignSelf: 'center', marginTop: hp(12) }}>Continue</Text></View>
                </View>
            } />
    )

}


export default ForgotPasswordScreen