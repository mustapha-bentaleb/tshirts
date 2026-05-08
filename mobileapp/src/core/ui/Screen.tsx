import { StyleSheet, View, type ViewProps } from 'react-native';

export function Screen(props: ViewProps) {
  return <View {...props} style={[styles.root, props.style]} />;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 16,
  },
});
