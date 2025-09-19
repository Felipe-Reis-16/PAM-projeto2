import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import Lista from './componentes/Lista';
import styles from './componentes/Style';

export default function App() {
  return (
    <View style={styles.background}>
      <Lista />
      <StatusBar style="auto" />
    </View>
  );
}
