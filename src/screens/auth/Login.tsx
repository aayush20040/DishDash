import { View, Text, TextInput, useColorScheme, Touchable, TouchableOpacity, Image, Pressable, Alert } from 'react-native'
import React, { useState,useEffect } from 'react'
import SolidView from '../components/SolidView'
import { hp, wp } from '../../utils/dimension'
import { useTheme } from '@react-navigation/native'
import AppRoutes from '../../routes/RouteKeys/appRoutes'
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { setAuth } from '../../redux/Reducers/userData'
import { useDispatch } from 'react-redux'
import AppUtils from '../../utils/appUtils'
const Login = ({navigation}:any) => {
    const [email, setEmail] = useState('')
    const [Password, setPassword] = useState('')
    const [Secure, setSecure] = useState(false)
    const { colors, images }: any = useTheme()
    const dispatch=useDispatch();



 useEffect(() => {
        GoogleSignin.configure({
            webClientId:
               '357600681899-cb693juspqtc0prgnsi6j09h5v1kkpki.apps.googleusercontent.com', // ✅ Replace with your Web Client ID
        });
    }, []);

    const onGoogleButtonPress = async () => {
        try {
            await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

            const userInfo = await GoogleSignin.signIn();
            console.log('userInfo', userInfo)
            const idToken = await GoogleSignin.getTokens();
            if (!idToken.idToken) throw new Error("No ID token found");

            const googleCredential = auth.GoogleAuthProvider.credential(idToken.idToken);
            const userCredential = await auth().signInWithCredential(googleCredential);
            const { user } = userCredential;
            firestore().collection('users').doc(user.uid).set({
                email: user.email,
                uid: user.uid,
                name: user.displayName,
            });

            console.log(user);
            AppUtils.showToast("Login Successfull")
            // navigation.navigate(AppRoutes.Dietarypref);
        } catch (error: any) {
            console.error("Google Sign-In Error", error);
            Alert.alert("Google Sign-In Failed", error.message || "Try again.");
        }
        dispatch(setAuth(true))
        console.log(setAuth);
    };


    const handleLogin = async () => {
        if (!Password) {
            Alert.alert("Please enter a password");
            return;
        }

        try {
            await auth().signInWithEmailAndPassword(email, Password);
            AppUtils.showToast("Login Successfull")
            // navigation.reset({
            //     index: 0,
            //     routes: [
            //         {
            //             name: "NonAuthStack",
            //             state: {
            //                 index: 0,
            //                 routes: [{ name: AppRoutes.Dietarypref }],
            //             },
            //         },
            //     ],
            // });
    } catch (error: any) {
        console.error("Login error:", error);
        Alert.alert("Login Failed", error.message);
    }
    dispatch(setAuth(true));
};

    
    return (
        <SolidView
            view={
                <View style={{ flex: 1, alignItems: 'center', paddingTop: hp(3) }}>
                    <Text style={{ color: 'rgba(245, 90, 90, 1)', fontFamily: 'Poppins-SemiBold', fontSize: 16, alignSelf: 'center' }}>Login</Text>

                    <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(10) }}>Email</Text>
                    <TextInput
                        placeholder='example@example.com'
                        value={email}
                        onChangeText={setEmail}
                        style={{ fontFamily:'Poppins-Regular',color:'white' ,width: '90%', alignSelf: 'center', backgroundColor: 'rgba(245, 90, 90, 0.7)', borderRadius: 20, paddingHorizontal: 20, }}
                        
                        placeholderTextColor={"white"}

                    />
                    <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(1.5) }}>Password</Text>
                    <View
                        style={{
                            width: "90%",
                            flexDirection: "row",
                            alignItems: "center",
                            backgroundColor: "rgba(245, 90, 90, 0.7)",
                            borderRadius: 20,
                            paddingHorizontal: 15,
                        }}
                    >
                        <TextInput
                            placeholder="○○○○○○○○○○"
                            value={Password}
                            onChangeText={setPassword}
                            style={{
                                flex: 1,
                                paddingVertical: 10,
                                color: "white",
                                fontFamily:'Poppins-Regular'
                            }}
                            placeholderTextColor={"white"}
                            secureTextEntry={Secure}
                        />

                        <TouchableOpacity onPress={() => setSecure(!Secure)}>
                            <Image
                                source={
                                    Secure
                                        ? require("../../assets/hidden.png")
                                        : require("../../assets/visible.png")
                                }
                                style={{ width: 24, height: 24, tintColor: "white" }}
                            />
                        </TouchableOpacity>
                    </View>

                    <Text onPress={()=>handleLogin()} style={{fontFamily:'Poppins-Regular',backgroundColor:'rgba(245, 90, 90, 0.7)',color:'white',paddingHorizontal:wp(25),paddingVertical:hp(1.5),borderRadius:20,alignSelf:'center',marginTop:hp(12)}}>Login</Text>
                    <Text  onPress={()=>navigation.navigate(AppRoutes.SignUp)}style={{fontFamily:'Poppins-Regular',backgroundColor:'rgba(245, 90, 90, 0.7)',color:'white',paddingHorizontal:wp(24),paddingVertical:hp(1.5),borderRadius:20,alignSelf:'center',marginTop:hp(3)}}>Signup</Text>
                    <Text onPress={()=>navigation.navigate(AppRoutes.ForgotPasswordScreen)} style={{fontFamily:'Poppins-SemiBold',fontSize:13,paddingTop:hp(8)}}>Forgot Password?</Text>
                     <Text style={{fontFamily:'Poppins-Regular',fontSize:9,paddingTop:hp(4)}}>Or SignUp with</Text>

                     <View style={{flexDirection:'row',width:'80%',marginTop:hp(2),justifyContent:'space-evenly'}}>
                        <Pressable >
                           <Image style={{ height:hp(4.7),width:wp(10),resizeMode:'cover'}}source={require('../../assets/Apple.png')}/>
                        </Pressable>
                        <Pressable onPress={()=>onGoogleButtonPress()}>
                            <Image style={{ height:hp(4.7),width:wp(10),resizeMode:'cover'}}source={require('../../assets/google.png')}/>
                        </Pressable>
                     </View>

                     <Text onPress={()=>navigation.navigate(AppRoutes.SignUp)}style={{fontFamily:'Poppins-Regular',fontSize:12,marginTop:hp(3.5)}}>Don't Have a Account? <Text style={{fontFamily:'Poppins-SemiBold'}}>Sign Up</Text></Text>

                </View>
            } />
    )

}


export default Login