import { View, Text, TextInput, useColorScheme, Touchable, TouchableOpacity, Image, Pressable, KeyboardAvoidingView, ScrollView, Platform, TouchableWithoutFeedback, Keyboard, Alert } from 'react-native'
import React, { use, useState } from 'react'
import SolidView from '../components/SolidView'
import { hp, wp } from '../../utils/dimension'
import { useTheme } from '@react-navigation/native'
import AppRoutes from '../../routes/RouteKeys/appRoutes'
import { KeyboardAwareScrollView } from '@codler/react-native-keyboard-aware-scroll-view'
import { useDispatch } from 'react-redux'
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { setAuth } from '../../redux/Reducers/userData'
import AppUtils from '../../utils/appUtils'
import SignupSucessModal from '../components/SignupSucessModal'
const SignUp = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const [name, setName] = useState('')
  const [Password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)

  const [Secure, setSecure] = useState(false)
  const [email, setEmail] = useState('')
  const [MobileNumber, setMobileNumber] = useState('+91')
  const [ConfirmPassword, setConfirmPassword] = useState('')
  const { colors, images }: any = useTheme()
  const createUser = async () => {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        Password
      );
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setMobileNumber("");

      await firestore().collection("users").doc(userCredential.user.uid).set({
        email: email,
        uid: userCredential.user.uid,
        password: Password,
        name: name,
        phoneNumber: MobileNumber,
      });
      setVisible(true)


      //   navigation.reset({
      //     index: 0,
      //     routes: [
      //       {
      //         name: "NonAuthStack",
      //         state: {
      //           index: 0,
      //           routes: [{ name: AppRoutes.Dietarypref }],
      //         },
      //       },
      //     ],
      //   });
      dispatch(setAuth(true));
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error) {
        const err = error;
        if (err.code === "auth/email-already-in-use") {
          Alert.alert("That email address is already in use!");
        } else if (err.code === "auth/invalid-email") {
          Alert.alert("That email address is invalid!");
        } else {
          console.error(err);
        }
      } else {
        console.error(error);
      }
    }
  };
  return (
    <SolidView
      view={
        <KeyboardAwareScrollView
          enableOnAndroid
          extraScrollHeight={hp(4)}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <View style={{ flex: 1, alignItems: 'center', paddingTop: hp(3) }}>
            <Text style={{ color: 'rgba(245, 90, 90, 1)', fontFamily: 'Poppins-SemiBold', fontSize: 16, alignSelf: 'center' }}>SignUp</Text>

            <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(10) }}>Full Name</Text>
            <TextInput
              placeholder='Name'
              value={name}
              onChangeText={setName}
              style={{ fontFamily: '', color: 'white', width: '90%', alignSelf: 'center', backgroundColor: 'rgba(245, 90, 90, 0.7)', borderRadius: 20, paddingHorizontal: 20, }}
              placeholderTextColor={"white"}
            />
            <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(1) }}>Email</Text>
            <TextInput
              placeholder='example@example.com'
              value={email}
              onChangeText={setEmail}
              style={{ fontFamily: '', color: 'white', width: '90%', alignSelf: 'center', backgroundColor: 'rgba(245, 90, 90, 0.7)', borderRadius: 20, paddingHorizontal: 20, }}
              keyboardType='email-address'
              placeholderTextColor={"white"}
              keyboardAppearance='dark'

            />
            <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(1) }}>Mobile Number</Text>
            <TextInput
              placeholder='+91........'
              value={MobileNumber}
              onChangeText={setMobileNumber}
              keyboardType='number-pad'
              style={{ fontFamily: '', color: 'white', width: '90%', alignSelf: 'center', backgroundColor: 'rgba(245, 90, 90, 0.7)', borderRadius: 20, paddingHorizontal: 20, }}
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
                  fontFamily: 'Poppins-Regular'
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
            <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(1.5) }}>Confirm Password</Text>

            <TextInput
              placeholder="○○○○○○○○○○"
              value={ConfirmPassword}
              onChangeText={setConfirmPassword}
              style={{
                paddingVertical: 10,
                color: "white",
                fontFamily: 'Poppins-Regular',
                width: "90%",
                backgroundColor: "rgba(245, 90, 90, 0.7)",
                borderRadius: 20,
                paddingHorizontal: 20
              }}
              placeholderTextColor={"white"}
              secureTextEntry={Secure}
            />






            <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, marginTop: hp(5) }}>By continuing, you agree to </Text>
            <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 12 }}>Terms of Use and<Text> Privacy Policy.</Text></Text>
            
            <Text onPress={() => createUser()} style={{ fontFamily: 'Poppins-Regular', backgroundColor: 'rgba(245, 90, 90, 0.7)', color: 'white', paddingHorizontal: wp(24), paddingVertical: hp(1.5), borderRadius: 20, alignSelf: 'center', marginTop: hp(3) }}>Signup</Text>
            <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, marginTop: hp(5) }}>Already Have An Account? <Text style={{ fontFamily: 'Poppins-SemiBold' }} onPress={() => navigation.navigate(AppRoutes.Login)}>Login</Text></Text>
            <SignupSucessModal
              visible={visible}
              onClose={() => setVisible(false)}
            />

          </View>
        </KeyboardAwareScrollView>

      } />
  )

}


export default SignUp