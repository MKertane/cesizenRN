import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';

function fmt(sec: number) { const m = Math.floor(sec/60); const s = Math.floor(sec%60); return `${m}:${String(s).padStart(2,'0')}`; }

export default function AudioPlayer({ source }: { source: any }) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isPlaying, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(0);

  useEffect(() => {
    let mounted = true;
    (async () => {
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      const { sound } = await Audio.Sound.createAsync(source, {}, onUpdate);
      if (!mounted) return;
      soundRef.current = sound;
    })();
    return () => { mounted = false; soundRef.current?.unloadAsync(); };
  }, [source]);

  async function onUpdate(status: any) {
    if (!status || !status.isLoaded) return;
    setPos((status.positionMillis || 0) / 1000);
    setDur((status.durationMillis || 0) / 1000);
    setPlaying(!!status.isPlaying);
  }

  async function toggle() {
    const s = soundRef.current;
    if (!s) return;
    const st: any = await s.getStatusAsync();
    if (!st.isLoaded) return;
    if (st.isPlaying) await s.pauseAsync(); else await s.playAsync();
  }

  return (
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.button} onPress={toggle}>
        <Text style={styles.btnText}>{isPlaying ? 'Pause' : 'Play'}</Text>
      </TouchableOpacity>
      <Text style={styles.time}>{fmt(pos)} / {fmt(dur || 0)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection:'row', alignItems:'center', gap: 12, paddingVertical: 8 },
  button: { backgroundColor:'#111827', paddingVertical:10, paddingHorizontal:16, borderRadius:10 },
  btnText: { color:'#fff', fontWeight:'600' },
  time: { color:'#333' }
});
