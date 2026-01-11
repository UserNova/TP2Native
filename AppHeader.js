import { StyleSheet, Text, View } from 'react-native';

export default function AppHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>My First React Native App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: '#3E4A59'
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F4CE14',
    textAlign: 'center'
  }
});
