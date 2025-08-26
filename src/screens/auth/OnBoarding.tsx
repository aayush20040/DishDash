import { View, Text, ActivityIndicator, Image, FlatList, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import { setOpenSettingsForNotificationsHandler } from '@react-native-firebase/messaging'
import { hp, wp } from '../../utils/dimension'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import ArrowGoBack from '../components/ArrowGoBack'
import AppRoutes from '../../routes/RouteKeys/appRoutes'

const OnBoarding = ({navigation}:any) => {
    const [data, setData] = useState()
    const [loading,setLoading]=useState(false)

    const fetchApi = async () => {
        try {
            setLoading(true)
            const response = await fetch('https://api.spoonacular.com/recipes/random?apiKey=f033908ce936440395ff693186b4d45f&number=6');
            const json = await response.json()
            setData(json.recipes);
        }
        catch(error){
            console.error(error);
        }
        finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        fetchApi();
    },[])
     if(loading) return <ActivityIndicator size={'large'} color={'rgba(239, 74, 121, 1)'}/>

     const renderItem=(({item}:any)=>{
        return(
            <View style={{flex:1,}}>
                <Image source={{ uri: item.image }} style={{height:hp(16),width:wp(42),marginVertical:hp(1),marginHorizontal:15,borderRadius:20}} resizeMode='cover' />
        </View>)

     })
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{flex:1,paddingTop:hp(4)}}>
        <View style={{flex:1,}}>
            <ArrowGoBack/>
            <FlatList
            showsVerticalScrollIndicator={false}
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            numColumns={2}
            />
          
            <Text style={{fontFamily:'Poppins-SemiBold',textAlign:'center',fontSize:20,alignSelf:'center'}} >Welcome</Text>
            <Text style={{fontFamily:'Poppins-Regular',textAlign:'center',fontSize:12,alignSelf:'center',paddingHorizontal:20,lineHeight:15,marginBottom:15}}>Find the best recipes that the world can provide you also with every step that you can learn to increase your cooking skills.</Text>
            <Text onPress={() =>navigation.navigate(AppRoutes.CookLevel)} style={{fontFamily:'Poppins-Regular',width:'60%',color:'white',paddingVertical:2,backgroundColor:'rgba(245, 90, 90, 1)',fontSize:25,textAlign:'center',alignSelf:'center',borderRadius:20,marginVertical:10}}> I'm New</Text>
             <Text style={{fontFamily:'Poppins-Regular',width:'60%',color:'white',paddingVertical:2,backgroundColor:'rgba(211, 209, 209, 0.9)',fontSize:25,textAlign:'center',alignSelf:'center',borderRadius:20,marginVertical:10}}>I've Been Here</Text>
            
        </View>
        
        </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default OnBoarding