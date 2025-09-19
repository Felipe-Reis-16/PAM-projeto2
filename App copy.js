import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, Button, TextInput, Image, ScrollView, ImageBackground, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function App() {
  const [nome, setNome] = useState("");
  const [img, setImg] = useState(require('./img/img1.png'));

  const trocaImagem = (x) => {
    x = x.toLowerCase();
    if (x == "img1"){
      setImg(require ('./img/img1.png'))
    }
    if (x == "img2" ){
      setImg(require ('./img/img2.jpg'))  
    }
    if (x == "img3"){
      setImg(require ('./img/img3.jpg'))
    }
    if (x == "img4"){
      setImg(require ('./img/img4.jpg'))
    }
    if (x == "img5"){
      setImg(require ('./img/img5.jpg'))
    }
    if (x == "img6"){
      setImg(require ('./img/img6.png'))
    }
    if (x == "img7"){
      setImg(require ('./img/img7.png'))
    }
    if (x == "img8"){
      setImg(require ('./img/img8.png'))
    }
    if (x == "img9"){
      setImg(require ('./img/img9.png'))
    }
    if (x == "img10"){
      setImg(require ('./img/img10.png'))
    }
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://wallpapers.com/images/hd/cars-2-pictures-ctnmurrefwnlcf55.jpg' }}
      style={styles.background}
    >
      <View style={styles.overlay} />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Digite img + "um número de 1 a 10":</Text>
    
        <TextInput 
          style={styles.input}
          onChangeText={(x)=> setNome(x)}
          placeholder="Digite uma imagem..."
        />

        <Text style={styles.textOutput}>Imagem escolhida: {nome}</Text>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => trocaImagem(nome)}
        >
        <Text style={styles.buttonText}>Clicar</Text>
        </TouchableOpacity>

        <Image source={img} style={styles.image}/>

        <StatusBar style="light" />
      </ScrollView>
    </ImageBackground>
  );
}