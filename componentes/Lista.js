import React, { useState } from "react";
import { Text, View, FlatList, Modal, Image, TouchableOpacity, ImageBackground } from "react-native";
import styles from "./Style";

function Lista() {
  const [modalVisible, setModalVisible] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const produtos = [
    { id: 1, nome:"Relâmpago McQueen", fabricante: "Chevrolet (Corvette C6 de corrida)", preco: 50000,
      descricao: "Um carro de corrida cheio de confiança e velocidade.", imagem: require("../img/mcqueen.png") },
    { id: 2, nome:"Mate", fabricante: "Chevrolet (Tow Truck 1951)", preco: 15000,
      descricao: "Um guincho leal e divertido, melhor amigo do McQueen.", imagem: require("../img/mate.png") },
    { id: 3, nome:"Doc Hudson", fabricante: "Hudson Hornet (1951)", preco: 30000,
      descricao: "Velha lenda das corridas, sábio e experiente.", imagem: require("../img/doc.png") },
    { id: 4, nome:"Luigi", fabricante: "Fiat (500 1959)", preco: 12000,
      descricao: "Apaixonado por pneus e orgulhoso de sua loja.", imagem: require("../img/luigi.jpg") },
    { id: 5, nome:"Guido", fabricante: "Iveco (Empilhadeira)", preco: 8000,
      descricao: "Empilhadeira rápida e eficiente, melhor amigo do Luigi.", imagem: require("../img/guido.jpg") },
    { id: 6, nome:"Sally Carrera", fabricante: "Porsche (911 Carrera 2002)", preco: 70000,
      descricao: "Uma Porsche elegante e a paixão do McQueen.", imagem: require("../img/sally.png") },
    { id: 7, nome:"Ramone", fabricante: "Chevrolet (Impala Lowrider 1959)", preco: 25000,
      descricao: "Artista de pintura automotiva, cheio de estilo.", imagem: require("../img/ramone.png") },
    { id: 8, nome:"Fillmore", fabricante: "Volkswagen (Kombi T2)", preco: 10000,
      descricao: "Uma Kombi hippie, tranquila e cheia de boas energias.", imagem: require("../img/fillmore.png") },
    { id: 9, nome:"Chick Hicks", fabricante: "Buick (Regal NASCAR 1980)", preco: 20000,
      descricao: "Um rival arrogante e competitivo nas pistas.", imagem: require("../img/chick.png") },
    { id: 10, nome:"King (Strip Weathers)", fabricante: "Plymouth (Superbird 1970)", preco: 60000,
      descricao: "Uma lenda das corridas, respeitado por todos.", imagem: require("../img/king.jpg") },
  ];

  const abrirModal = (produto) => {
    setProdutoSelecionado(produto);
    setModalVisible(true);
  };

  return (
    <ImageBackground 
      source={{ uri: "https://wallpapers.com/images/hd/cars-2-pictures-ctnmurrefwnlcf55.jpg" }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        style={styles.lista}
        contentContainerStyle={styles.listaConteudo}
        ListHeaderComponent={
          <Text style={styles.tituloLista}>🏁 Personagens de Carros 🏎️</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitulo}>{item.nome}</Text>
            <Text style={styles.cardTexto}>Fabricante: {item.fabricante}</Text>
            <Text style={styles.cardTexto}>Preço em 2006: US$ {item.preco.toLocaleString()}</Text>
            <Text style={styles.cardTexto}>Id do carro: {item.id}</Text>

            <TouchableOpacity 
              style={styles.botao}
              onPress={() => abrirModal(item)}
            >
              <Text style={styles.botaoTexto}>Descrição</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalConteudo}>
            {produtoSelecionado && (
              <>
                <Text style={styles.modalTitulo}>{produtoSelecionado.nome}</Text>
                <Image 
                  source={produtoSelecionado.imagem}
                  style={styles.modalImagem}
                />
                <Text style={styles.modalTexto}>{produtoSelecionado.descricao}</Text>
                <TouchableOpacity 
                  style={styles.modalBotao}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.modalBotaoTexto}>Fechar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

export default Lista;
