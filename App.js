import { Text, SafeAreaView, StyleSheet, View, ScrollView, Image} from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <View>
    <Text> Look. I know you might hate me now because what happened at the party, but here´s The Thing. </Text>
    <Text style={{color:"blue"}}> Hi. I´m The Thing.</Text>
    <ScrollView style ={styles.ScrollView}>
    <Text style={styles.text}>
    Ben Grimm a.k.a. The Thing was an astronaut and former USAF test pilot.Grimm was exposed to high levels of cosmic radiation when his best friend, scientist Dr. Reed Richards took him and his friends Sue Storm and her younger brother Johnny Storm, into space in the stolen rocket; Marvel-1. The radiation mutated him and his friends, turning him into a super-strong rock like monster with a "Heart of Gold". Together they became the Fantastic Four, a team of adventurers who explored space, time, and alternate dimensions and saved the world along the way from science-based threats.
    </Text>
    </ScrollView>
    <Image source={{uri:"https://comicbook.com/wp-content/uploads/sites/4/2025/01/Marvel-Rivals-Thing.jpg?resize=1024,576"}} style={{width: 1024, height: 576}}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  text:{
    fontSize: 18,
    fontWeight: "bold",
  }
});
