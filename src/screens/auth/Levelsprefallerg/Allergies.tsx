import { View, Text, ActivityIndicator, Image, FlatList, Pressable, Touchable, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import SolidView from '../../components/SolidView'
import { hp, wp } from '../../../utils/dimension'
import { useDispatch, UseDispatch, useSelector } from 'react-redux'
import {setAllergens} from '../../../redux/Reducers/userData'
import ArrowGoBack from '../../components/ArrowGoBack'
import Slider from '../../components/Slider'
import AppRoutes from '../../../routes/RouteKeys/appRoutes'

const Allergies = ({navigation}:any) => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<any[]>([])
  const dispatch=useDispatch();


  const fetchapi = async () => {
    try {
      setLoading(true)
      const response = await fetch(
        'https://api.spoonacular.com/recipes/random?apiKey=f033908ce936440395ff693186b4d45f&number=21'
      )
      const json = await response.json()
      setData(json.recipes) 
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  const itemSelection = (item:any) => {
  if (selected.includes(item.title)) {
    setSelected(selected.filter((title) => title !== item.title));
  } else {
    setSelected([...selected, item.title]);
  }
};

  useEffect(() => {
    fetchapi()
  }, [])

  const renderItem = ({ item,index }: any) => {
    //  console.log("this is the data" ,userIsSignedInOrNot)
    //  console.log("this is the data" ,userIsSignedInOrNot)
    const isSelected = selected.includes(item.title);
    dispatch(setAllergens(selected));

    return (
      <View style={{ flex: 1 }}>
        <TouchableOpacity onPress={() => itemSelection(item)} >
          <Image
            source={{ uri: item.image }}
            style={{
              height: hp(12),
              width: wp(30),
              marginVertical: hp(1),
              marginHorizontal: wp(2),
              borderRadius: 20,
              borderWidth: 1,
              borderColor: isSelected ? 'rgba(241, 112, 112, 1)' : 'white',
            }}
            resizeMode="cover"
          />
          <Text style={{ fontSize: 10, fontFamily: 'Poppins-Regular', textAlign: 'center' }}>{item.title}</Text>
        </TouchableOpacity>
      </View>
    );
  }


  if(loading) return(<ActivityIndicator size={'large'} color={'rgba(239, 74, 121, 1)'}/>)



  return (
    <SolidView
      view={
        <View style={{ flex: 1 }}>
          <ArrowGoBack/>
          <Slider  style={{ alignSelf: "flex-end"}}/>
          <View style={{ alignItems: 'center', paddingTop: hp(3) }}>
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: 17,
                textAlign: 'left',
                alignSelf: 'flex-start',
                paddingHorizontal: 15,
              }}
            >
              You have any allergic?
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                textAlign: 'left',
                alignSelf: 'flex-start',
                paddingHorizontal: 15,
              }}
            >
              Lorem ipsum dolor sit amet consectetur. Leo ornare ullamcorper viverra ultrices in.
            </Text>
          </View>

          
            <FlatList
              data={data}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              numColumns={3}
              contentContainerStyle={{ paddingBottom: hp(10) }}
            />
            <Text onPress={()=>navigation.navigate(AppRoutes.Login)}style={{ color:'white',borderWidth:1,borderColor:'pink',elevation:20,position:"absolute",fontFamily:'Poppins-regular',paddingVertical:14,paddingHorizontal:30,width:'80%',fontSize:20,alignSelf:'center',textAlign:'center',borderRadius:20,backgroundColor:'rgba(245, 90, 90, 1)',bottom:0,marginBottom:10}}>Continue</Text>
        </View>
      }
    />
  )
}

export default Allergies
