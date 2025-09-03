import { Text, TextProps } from 'react-native';
export function ThemedText(props: TextProps & { type?: 'title' | 'subtitle' | 'defaultSemiBold' }) {
  const style = [{ fontSize: props.type === 'title' ? 28 : props.type === 'subtitle' ? 18 : 14 }].concat(props.style || []);
  return <Text {...props} style={style} />;
}
