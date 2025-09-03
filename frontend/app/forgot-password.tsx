import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function ForgotPasswordScreen() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');

  async function onSubmit() {
    await requestPasswordReset(email.trim());
    alert('If the account exists, a reset email has been sent (or check server logs in dev).');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot password</Text>
      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TouchableOpacity style={styles.button} onPress={onSubmit}><Text style={styles.buttonText}>Request reset</Text></TouchableOpacity>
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
