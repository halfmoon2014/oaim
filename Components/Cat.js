import React ,{useState }from 'react';
import { Text, TextInput, View,Button } from 'react-native';

const Cat = (props) => {
    const [isHungry, setIsHungry] = useState(true);
    const [myObj,setMyObj] = useState({name:'zs',age:21});
   
  return (
    props.show &&
    <View>
      <Text>
        I am {props.name}, and I am {isHungry ? "hungry" : "full"}!
      </Text>
      <Text>
        age={myObj.age}!
      </Text>      
      <Button
        onPress={() => {
          setIsHungry(false);
          const data = { ...myObj }
          data.age=data.age+1;
          setMyObj(data)
        }}
        //disabled={!isHungry}
        title={isHungry ? "Pour me some milk, please!" : "Thank you!"}
      />
    </View>
  );
}

export default Cat;