import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { AFFIRMATION_IMAGES } from '@/constants/affirmations';

export default function AffirmationDetail() {
  const { id } = useLocalSearchParams();
  const it = useMemo(() => AFFIRMATION_IMAGES.find(x => x.id === id), [id]);
  if (!it) return <View style={styles.container}><Text>Not found.</Text></View>;
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
      <Stack.Screen options={{ title: it.title }} />
      <Image source={it.src} style={{ width:'100%', height:360 }} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title}>{it.title}</Text>
        <Text style={styles.note}>Breathe slowly. Read an affirmation you like aloud and repeat 3×.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16 },
  body: { paddingHorizontal:16, paddingTop:12 },
  title: { fontSize:24, fontWeight:'700', marginBottom:8 },
  note: { color:'#555', marginTop:8 }
});
