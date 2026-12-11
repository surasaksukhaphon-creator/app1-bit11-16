import {View, Text, StyleSheet, Image} from 'react-native'

export default function identi(){
   return(
      <View style={Styles.Over_View}>
      <View>
         <Image source={require('@/assets/images/6911679185748 (1).jpg')}
         style={{
            width:200,
            height:200,
            borderRadius:100,
            marginLeft:90,
            marginTop:70,
            borderColor:"#733efb",
            borderWidth:5
         }} />
         <Text style={Styles.row_hand1}>สุรศักดิ์ ศุขพร</Text>
         <Text style={Styles.row_hand2}>ผมมั่วเกินใครจะเชื่อ</Text>
      </View>
      <View style={Styles.Cord_Data}>
         <Text style={Styles.Cord_Text}>ห้อง BIT1/1 เลขที่99</Text>
         <Text style={Styles.Cord_Text}>Email: FakeGmail.com</Text>
         <Text style={Styles.Cord_Text}>phone 66+ x4x-x88-x037 </Text>
      </View>
      <View>
         <Text style={Styles.Image_hobby_Text}>ภาพกิจกรรมทั้งหมด</Text>
      </View>
      <View style={{flexDirection:'row'}}>
         <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWYYrh0SpdWzu-W-gzMnFHTKHXpISg4PTTm9OvXq5C_nHr3pRljrHXhdFx&s=10'}}
         style={Styles.Image_hobby}/>
         <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2pSp1Oib2LAIf4r19UC7rj1nkxTIYQ3eQOGwVM6wetw&s=10'}}
         style={Styles.Image_hobby}/>
         <Image source={{uri:'https://substackcdn.com/image/fetch/$s_!8jiS!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9f6cd37e-ee85-4197-9759-342e496afae7_6720x4480.jpeg'}}
         style={Styles.Image_hobby}/>
      </View>

      </View>
   )
}

const Styles = StyleSheet.create({
   Text_hand:{
      fontSize:40,
      marginLeft:90,
      color:"#2668ea"
   },
   Over_View:{
      flex:1,
      backgroundColor:"#f0e5e8"
   },
   Image_Style:{
      backgroundColor:"#4b4bed",
      borderRadius:30,
      marginLeft: 2,
      marginRight: 2
   },

   row_hand1:{
      marginLeft:110,
      marginTop:10,
      fontSize:30
   },
   row_hand2:{
      marginLeft:100,
      fontSize:25,
      color:"#838a8a"
   },

   Cord_Data:{
    backgroundColor:'#526bab',
    marginLeft:10,
    marginRight:10,
    borderRadius:20,
    height:150
   },

   Cord_Text:{
      marginTop:5,
      marginLeft:20,
      fontSize:30,
      color:"yellow"
   },

   Image_hobby_Text:{
      marginLeft:15,
      marginTop:10,
      fontSize:20,
      color:"#27111195"
   },

   Image_hobby:{
      width:120,
      height:120,
      borderRadius:40,
      marginLeft:10
   }
});