import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import { Link } from 'expo-router';
import { AFFIRMATION_IMAGES } from '@/constants/affirmations';

export default function AffirmationsScreen() {
  const numColumns = 2;
  const size = (Dimensions.get('window').width - 16*2 - 12) / numColumns;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Affirmations</Text>
      <FlatList
        contentContainerStyle={{ gap: 12 }}
        columnWrapperStyle={{ gap: 12 }}
        numColumns={numColumns}
        data={AFFIRMATION_IMAGES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link href={`/affirmation/${item.id}`} asChild>
            <TouchableOpacity style={[styles.card, { width: size }]}>
              <Image source={item.src} style={[styles.image, { width: size, height: size }]} />
              <Text style={styles.cardTitle}>{item.title}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16 },
  title: { fontSize:24, fontWeight:'600', marginBottom:12 },
  card: { borderRadius:12, overflow:'hidden', backgroundColor:'#fafafa' },
  image: { borderTopLeftRadius:12, borderTopRightRadius:12 },
  cardTitle: { padding:8, fontWeight:'600' }
});
