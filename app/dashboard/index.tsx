import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { styles } from '../ccs/style';
import { Link } from 'expo-router';

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Text style = {styles.titulo}>Dashboard ❤️</Text>
      <Link style={styles.btn1} href="/">Voltar </Link>
      <StatusBar style="auto" />
    </View>
  );
}
;