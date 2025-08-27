import { View, Text, TextInput, useColorScheme, Touchable, TouchableOpacity, Image, Pressable, KeyboardAvoidingView, ScrollView, Platform, TouchableWithoutFeedback, Keyboard, Alert } from 'react-native'
import React, { use, useState } from 'react'
import SolidView from '../components/SolidView'
import { hp, wp } from '../../utils/dimension'
import { useTheme } from '@react-navigation/native'
import AppRoutes from '../../routes/RouteKeys/appRoutes'
import { KeyboardAwareScrollView } from '@codler/react-native-keyboard-aware-scroll-view'
import { useDispatch } from 'react-redux'
import firestore, { doc, getDoc, getFirestore } from "@react-native-firebase/firestore";
import { Dropdown } from "react-native-element-dropdown";
import CameraModalSignup from '../modals/CameraModalSignup'
import DatePicker from '../components/DatePicker'
import moment from "moment";
import auth from "@react-native-firebase/auth";
const genderOptions = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Transgender", value: "transgender" },
];

const SignUpExtension = ({ navigation }: any) => {
    const dispatch = useDispatch();
    const [value, setValue] = useState<string | null>(null);
    const [dob, setDob] = useState(new Date());
    const [isPickerVisible, setPickerVisible] = useState(false);
    const [name, setName] = useState('')
    const [imageUri, setImageUri] = useState(null);
    const [showModal, setShowmodal] = useState(false);
    const [MobileNumber, setMobileNumber] = useState('+91')
    const { colors, images }: any = useTheme()
    const cameraupload = require('../../assets/Profile.png')



    const handleConfirm = (date: Date) => {
        setPickerVisible(false);
    };
   const createUser = async () => {
  try {
     const user = auth().currentUser!;


    await firestore().collection("users").doc(user.uid).update({
      name: name.trim(),
      phoneNumber: MobileNumber,
      gender: value, 
      DateOFBirth:moment(dob).format("DD/MM/YYYY"), 
    });

    Alert.alert("Success", "Profile updated successfully");

    // navigation.reset({
    //   index: 0,
    //   routes: [{ name: AppRoutes.Dietarypref }],
    // });
  } catch (error: any) {
    console.error("Firestore update error:", error);
    Alert.alert("Error", error.message || "Something went wrong");
  }

        setName('')
        setValue(null)
        setDob(new Date())
        setMobileNumber('+91')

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
                        <Text style={{ color: 'rgba(245, 90, 90, 1)', fontFamily: 'Poppins-SemiBold', fontSize: 16, alignSelf: 'center' }}>Profile</Text>
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 15, marginTop: hp(5), alignSelf: 'flex-start', paddingHorizontal: 20., }}>Complete your profile </Text>
                        <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, marginTop: hp(1), alignSelf: 'flex-start', paddingHorizontal: 20., }}>lorem ipsum dolor sit amet pretium cras id dui pellentesque ornare. Quisque malesuada netus pulvinar diam. </Text>

                        <View style={{ height: hp(15), width: hp(15), borderRadius: hp(7.5), }}>
                            <Image source={imageUri ? { uri: imageUri } : cameraupload}
                                style={{ height: hp(15), width: hp(15), borderRadius: hp(7.5), }} />
                            <TouchableOpacity hitSlop={10} onPress={() => setShowmodal(true)} style={{ position: "absolute", right: 4, bottom: 10 }}>
                                <Image source={require('../../assets/Imageedit.png')} style={{ height: 30, width: 30, resizeMode: 'contain', }} />
                            </TouchableOpacity>

                        </View>

                        <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(3) }}>Full Name</Text>
                        <TextInput
                            placeholder='Name'
                            value={name}
                            onChangeText={setName}
                            style={{ fontFamily: '', color: 'white', width: '90%', alignSelf: 'center', backgroundColor: 'rgba(245, 90, 90, 0.7)', borderRadius: 20, paddingHorizontal: 19, }}
                            placeholderTextColor={"white"}
                        />
                        <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(1) }}>Gender</Text>
                        <Dropdown
                            style={{
                                height: hp(5.2),
                                width: '90%',
                                borderRadius: 20,
                                paddingHorizontal: 19,
                                backgroundColor: 'rgba(245, 90, 90, 0.7)',


                            }}
                            placeholderStyle={{
                                fontSize: 14,
                                color: "white",
                                


                            }}
                            selectedTextStyle={{
                                fontSize: 14,
                                color: 'white',
                                fontFamily: 'Poppins-Regular',
                                paddingHorizontal: 10
                            }}
                            data={genderOptions}
                            labelField="label"
                            valueField="value"
                            maxHeight={120}
                            containerStyle={{
                                borderRadius: 20, 
                                backgroundColor: "#f8f6f6ff", 
                                elevation: 5,
                                shadowColor: "#000", 
                                shadowOpacity: 0.1,
                                shadowOffset: { width: 0, height: 2 },
                                shadowRadius: 4,
                                width: '90%',
                                borderWidth: 1


                            }}
                            placeholder="Choose gender"
                            value={value}
                            onChange={(item: any) => setValue(item.value)}
                        />
                        <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(1) }}>Mobile Number</Text>
                        <TextInput
                            placeholder='+91........'
                            value={MobileNumber}
                            onChangeText={setMobileNumber}
                            keyboardType='number-pad'
                            style={{ fontFamily: '', color: 'white', width: '90%', alignSelf: 'center', backgroundColor: 'rgba(245, 90, 90, 0.7)', borderRadius: 20, paddingHorizontal: 19, }}
                            placeholderTextColor={"white"}
                        />


                        <Text style={{ alignSelf: 'flex-start', paddingHorizontal: 15, fontSize: 15, fontFamily: 'Poppins-Regular', paddingTop: hp(1.5) }}>Date Of Birth</Text>

                        <TouchableOpacity onPress={() => setPickerVisible(true)}>
                            <TextInput
                                style={{
                                 
                                    borderRadius: 20,
                                    paddingVertical:7,
                                    paddingHorizontal:19,
                                    fontSize: 16,
                                    backgroundColor: "rgba(245, 90, 90, 0.7)",
                                    width: wp(90),
                                    color:"white",
                                    fontFamily:'Poppins-Regular'

                                }}
                                placeholder="Select DOB"
                                value={dob ? moment(dob).format("DD/MM/YYYY") : ""}
                                editable={false} // prevent manual typing
                                pointerEvents="box-only"
                            />
                        </TouchableOpacity>


                        <DatePicker
                            isVisible={isPickerVisible}
                            mode="date"
                            onConfirm={handleConfirm}
                            onCancel={() => setPickerVisible(false)}
                            selectedDate={dob}
                            maxDate={new Date()}
                        />

                        <Text onPress={()=>createUser()} style={{ marginTop: hp(7), fontFamily: 'Poppins-Regular', backgroundColor: 'rgba(245, 90, 90, 0.7)', color: 'white', paddingHorizontal: wp(24), paddingVertical: hp(1.5), borderRadius: 20, alignSelf: 'center' }}>Continue</Text>
                    </View>
                    <CameraModalSignup
                        visible={showModal}
                        onClose={() => setShowmodal(false)}
                        setImageUri={setImageUri}
                    />
                </KeyboardAwareScrollView>

            } />
    )

}


export default SignUpExtension