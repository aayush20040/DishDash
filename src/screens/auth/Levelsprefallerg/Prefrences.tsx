import { View, Text, ActivityIndicator, Image, FlatList, Pressable, Touchable, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import SolidView from '../../components/SolidView'
import { hp, wp } from '../../../utils/dimension'
import AppRoutes from '../../../routes/RouteKeys/appRoutes'
import { useDispatch,useSelector} from 'react-redux'
import { setPrefrences } from '../../../redux/Reducers/userData'
import ArrowGoBack from '../../components/ArrowGoBack'
import Slider from '../../components/Slider'
const Prefrences = ({navigation}:any) => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<any[]>([])
  const dispatch=useDispatch();
  // console.log("selected",selected)
  
  // const userIsSignedInOrNot = useSelector((state: any) => state.userData.Allergens)
  //  console.log("this is the userIsSignedInOrNot" ,userIsSignedInOrNot)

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

  const renderItem = ({ item }: any) => {
    const isSelected = selected.includes(item.title);
    dispatch(setPrefrences(selected))
  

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
              borderColor: isSelected ? 'rgba(246, 113, 113, 1)' : 'white',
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
          <ArrowGoBack />
          <Slider  style={{ alignSelf:"center" }}/>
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
              Select your cuisines preferences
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
              Please select your cuisines preferences for better
              recommendations or you can skip it.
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
            <View style={{justifyContent:'space-around',flexDirection:'row',position:"absolute",bottom:0,width:'100%'}}>
            <Text onPress={()=>navigation.navigate(AppRoutes.Allergies)} style={{borderColor:'pink',elevation:20,fontFamily:'Poppins-regular',paddingVertical:14,paddingHorizontal:30,width:'40%',fontSize:20,textAlign:'center',borderRadius:20,backgroundColor:'white',marginBottom:10}}>Skip</Text>
            <Text onPress={()=>navigation.navigate(AppRoutes.Allergies)} style={{color:'white',borderWidth:1,borderColor:'pink',elevation:20,fontFamily:'Poppins-regular',paddingVertical:14,paddingHorizontal:25,width:'40%',fontSize:20,textAlign:'center',borderRadius:20,backgroundColor:'rgba(245, 90, 90, 1)',marginBottom:10}}>Continue</Text>
            </View>
        </View>
      }
    />
  )
}

export default Prefrences

