import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Splash from "../../screens/auth/Splash";
import WalkThrough1 from "../../screens/auth/WalkThrough1";
import WalkThrough2 from "../../screens/auth/WalkThrough2";
import AppRoutes from "../RouteKeys/appRoutes";
import OnBoarding from "../../screens/auth/OnBoarding";
import CookLevel from "../../screens/auth/Levelsprefallerg/CookLevel";
import Prefrences from '../../screens/auth/Levelsprefallerg/Prefrences'
import Allergies from "../../screens/auth/Levelsprefallerg/Allergies";
import Login from "../../screens/auth/Login";
import SignUp from "../../screens/auth/SignUp";
import SignUpExtension from "../../screens/auth/SignUpExtension";
import ForgotPasswordScreen from  "../../screens/auth/ForgotPasswordScreen";
export default function AuthStack() {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={AppRoutes.Splash} component={Splash} />
      <Stack.Screen name={AppRoutes.WalkThrough1} component={WalkThrough1} />
      <Stack.Screen name={AppRoutes.WalkThrough2} component={WalkThrough2} />
      <Stack.Screen name={AppRoutes.OnBoarding} component={OnBoarding} />
      <Stack.Screen name={AppRoutes.CookLevel} component={CookLevel} />
      <Stack.Screen name={AppRoutes.Prefrences} component={Prefrences}/>
       <Stack.Screen name={AppRoutes.Allergies} component={Allergies}/>
       <Stack.Screen name={AppRoutes.ForgotPasswordScreen} component={ForgotPasswordScreen}/>
       <Stack.Screen name={AppRoutes.Login} component={Login}/>
       <Stack.Screen name={AppRoutes.SignUp} component={SignUp}/>
       <Stack.Screen name={AppRoutes.SignUpExtension} component={SignUpExtension}/>

    </Stack.Navigator>
  );
}
