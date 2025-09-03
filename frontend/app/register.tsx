import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  async function onSubmit() {
    await register(email.trim(), password, confirmPassword);
    router.replace('/(tabs)');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <TextInput style={styles.input} placeholder="Confirm password" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />
      <TouchableOpacity style={styles.button} onPress={onSubmit}><Text style={styles.buttonText}>Sign up</Text></TouchableOpacity>
      <Link href="/login" style={{ marginTop: 8 }}>Back to login</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:24 },
  title: { fontSize: 28, marginBottom: 12, fontWeight: '600' },
  input: { borderWidth:1, borderColor:'#ddd', padding:12, borderRadius:8, marginVertical:6 },
  button: { backgroundColor:'#111827', padding:14, borderRadius:10, marginTop:8, alignItems:'center' },
  buttonText: { color:'#fff', fontWeight:'600' }
});
