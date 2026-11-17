//นำเข้า ภาพ ข้อความ วิว จาก ชื่อไลบรารี่
import { Image, StyleSheet, Text, View } from "react-native";

//ส่งออก เริ่มต้น ฟังก์ชั่น ชื่อฟังก์ชั่น
export default function App() {
return (
<View style={homeStyle.container}>

<Text style={homeStyle.title}>Information</Text>

<Image 
 source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThCh-hXrCdUqje2N0RcMhwRheLLWywdqxdCkqfMrxZsw&s=10' }}
style={{
width: 140, // กว้าง
height: 200, // สูง
borderRadius: 16, // มุมโค้ง
borderWidth: 3, // ขอบหนา
borderColor: "white", // สีขอบ
marginTop: 30, // ระยะห่างด้านบน
}}
/>

<View style={{marginTop: 30, alignItems: "center",
backgroundColor: "#5e311786",padding: 20 ,borderRadius: 16,
}}>
<Text style={homeStyle.title}>Surasak Sukhaphon</Text>
<Text style={homeStyle.title}>Fake@gmail.com</Text>
<Text style={homeStyle.title}>099-809-980-8987</Text>
   </View>



{/* เรียงวัตถุแนวนอน ซ้ายไปขวา */}
<View style={{flexDirection: "row",
marginTop: 30,
}}>
<Image
source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPDWHGMqhQ8xER6N8J7OdlXN3AOHNL0BlLaqdKjkdmZg&s=10' }}
style={{
width: 140, // กว้าง
height: 100, // สูง
borderRadius: 16, // มุมโค้ง
borderWidth: 3, // ขอบหนา
borderColor: "white", // สีขอบ
}}
/>

<Image
source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBer6lEPOyCpKh_hkUu3FJX8yfej0_fCK4eyeJd_MEKQ&s=10' }}
style={{
width: 140, // กว้าง
height: 100, // สูง
borderRadius: 16, // มุมโค้ง
borderWidth: 3, // ขอบหนา
borderColor: "white", // สีขอบ
}}
/>

<Image
source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmSBvOt1Jag-DcN7V5ZmDHhpLq4SwYtkZoPbUQOgNOcQ&s=10' }}
style={{
width: 140, // กว้าง
height: 100, // สูง
borderRadius: 16, // มุมโค้ง
borderWidth: 3, // ขอบหนา
borderColor: "white", // สีขอบ
}}
/>
</View>

</View>
)
}

//สร้างสไตล์ตกแต่ง
const homeStyle = StyleSheet.create({
container: {
backgroundColor: "#5e311786", // สีพื้นหลัง
flex: 1, //ขยายเต็มที่
alignItems: "center",
},
title: {
color: "white", //สีอักษร
fontSize: 32, //ขนาดอักษร
fontWeight: 700, //ความหนาอักษร 100-900
fontStyle: "italic", //เอียง
textAlign: "center", //
}
})