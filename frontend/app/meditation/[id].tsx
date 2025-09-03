import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { MEDITATIONS } from '@/constants/meditations';
import AudioPlayer from '@/components/AudioPlayer';

export default function MeditationDetail() {
  const { id } = useLocalSearchParams();
  const m = useMemo(() => MEDITATIONS.find(x => x.id === id), [id]);

  if (!m) return <View style={styles.container}><Text>Not found.</Text></View>;

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
      <Stack.Screen options={{ title: m.title }} />
      <Image source={m.image} style={{ width:'100%', height:240 }} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title}>{m.title}</Text>
        <AudioPlayer source={m.audio} />
        <Text style={styles.note}>Find a quiet place, sit comfortably, and press play.</Text>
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
