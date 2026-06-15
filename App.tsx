/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState} from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {Text} from 'react-native';

import {
  SafeAreaView,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
 
import Cat from './Components/Cat';
import PizzaTranslator from './Components/PizzaTranslator';
import ScrollViewDemo from './Components/ScrollViewDemo';
import FlatListBasics from './Components/FlatListBasics';
import SectionListBasics from './Components/SectionListBasics';
import Browser from './Components/Browser';
import MenuGrid from './Components/MenuGrid';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [browserUrl, setBrowserUrl] = useState('https://reactnative.dev/');

  return (
    // <SafeAreaProvider>
    //   {/* <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
    //   <AppContent /> */}
    //       <View
    //   style={{
    //     flex: 1,
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //   }}>
    //   <Text>Try editing me! 🎉</Text>
    // </View>
    // </SafeAreaProvider>
    <ScrollView>
      <Text style={{marginTop: 120}} >Some text</Text>
      {/* <View>
        <Text>Some more text</Text>
        <Image
          source={{
            uri: 'https://reactnative.dev/docs/assets/p_cat2.png',
          }}
          style={{width: 200, height: 200}}
        />
      </View>
      <TextInput
        style={{
          height: 40,
          borderColor: 'gray',
          borderWidth: 1,
        }}
        defaultValue="You can type in me....1234"
      /> */}
      <View>
        {/* <Cat show={false} name="Maru" />
        <Cat show={false} name="Jellylorum" />
        <Cat show={false} name="Spot" />
        <PizzaTranslator show={false}></PizzaTranslator>
        <ScrollViewDemo show={false}></ScrollViewDemo>
        <FlatListBasics show={false}></FlatListBasics>
        <SectionListBasics show={false}></SectionListBasics> */}
        <MenuGrid show={true} onOpenUrl={setBrowserUrl} />
        <Browser show={true} url={browserUrl} />
      </View>
    </ScrollView>    
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
