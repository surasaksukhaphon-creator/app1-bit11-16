import { View, Text, Image, StyleSheet } from "react-native";
export default function App() {
  return (
    <View style={homeStyle.container}>
      <Text style={homeStyle.title}> Information </Text>
      <Image source={require('@/assets/images.jpeg')}
        style={{
          width: 200,
          height: 200,
          borderRadius: 100,
          borderColor: "lightblue",
        }
        }
      />

      <View>
        <Text style={homeStyle.title}>สุรศักดิ์ ศุขพร</Text>
        <Text>ห้อง BIT1/1 เลขที่16</Text>
        <Text>Fake@gmail.com</Text>
      </View>

      <View style={{ flexDirection: "row"}}>  
        <Image source={{ uri: "https://www.swedishnomad.com/wp-content/images/2016/05/Bangkok-reseguide.jpg" }} 
        style={{
        width:120,
        height:120,
      }}/>

      <Image source={{ uri: "https://www.travelandleisure.com/thmb/qNt0QAkzsMPBBnBuvTFZahrtjPg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/TAL-khao-san-road-TODOBANGKOKDOTY0325-442afa5810b0468093e0abb39ef97e76.jpg" }} 
        style={{
        width:120,
        height:120,
      }}/>

      <Image source={{ uri: "https://d2e5ushqwiltxm.cloudfront.net/wp-content/uploads/sites/67/2023/08/29092117/Experience-the-captivating-charm-of-Walking-Street-in-Bangkok.jpg" }} 
        style={{
        width:120,
        height:120,
      }}/>
      </View>



    </View>
  )
}

const homeStyle = StyleSheet.create({
  container: {
    backgroundColor: "pink",
    flex: 1,
    alignItems: "center",

  },

  title: {
    color: "white",
    fontSize: 32,
      fontWeight: 700,
    fontStyle: "italic",
    textAlign: "center",
    backgroundColor: "green",
  }
})