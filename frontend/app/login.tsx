import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit() {
    await login(email.trim(), password);
    router.replace('/(tabs)');
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.button} onPress={onSubmit}><Text style={styles.buttonText}>Login</Text></TouchableOpacity>
      <View style={{ flexDirection: 'row', gap: 16, marginTop: 8 }}>
        <Link href="/register">Create account</Link>
        <Link href="/forgot-password">Forgot password?</Link>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:24 },
  title: { fontSize: 28, marginBottom: 12, fontWeight: '600' },
  input: { borderWidth:1, borderColor:'#ddd', padding:12, borderRadius:8, marginVertical:6 },
  button: { backgroundColor:'#111827', padding:14, borderRadius:10, marginTop:8, alignItems:'center' },
  buttonText: { color:'#fff', fontWeight:'600' }
});
