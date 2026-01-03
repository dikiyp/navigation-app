import { Text, View } from 'react-native';

import { StyleSheet } from 'react-native-unistyles';

export default function TabTwoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Explore Tab</Text>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: theme.colors.text,
    fontSize: theme.fontSize(4),
    fontFamily: theme.fontFamily.bold,
  },
}));
