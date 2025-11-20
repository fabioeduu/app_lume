import { View, Text, TextInput, StyleSheet, Alert, ScrollView, TouchableOpacity,
     TextInputProps, Image, KeyboardAvoidingView } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { createUser } from '../api/auth';

function Register() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    idade: '',
    password: '',
    confirmPassword: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const updateForm = (key: string, value: string) =>
    setForm({ ...form, [key]: value });

  const validate = () => {
    const { nome, email, idade, password, confirmPassword } = form;

    if (!nome || !email || !idade || !password || !confirmPassword)
      return 'Preencha todos os campos';

    if (password !== confirmPassword)
      return 'As senhas não conferem';

    if (password.length < 6)
      return 'A senha deve ter no mínimo 6 caracteres';

    const idadeNum = parseInt(idade);
    if (isNaN(idadeNum) || idadeNum < 18 || idadeNum > 120)
      return 'Idade deve estar entre 18 e 120 anos';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return 'Email inválido';

    return null;
  };

  const handleRegister = async () => {
    const error = validate();
    if (error) return Alert.alert('Erro', error);

    setIsLoading(true);

    try {
      await createUser({
        nome: form.nome.trim(),
        email: form.email.trim(),
        idade: parseInt(form.idade),
        password: form.password,
      });

      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!', [
        {
          text: 'OK',
          onPress: () => router.navigate('/(auth)')
        }
      ]);
      
    } catch (err: any) {
      // Se for erro 409, esse email já existe
      if (err.response?.status === 409) {
        Alert.alert('Erro', 'Este email já está cadastrado');
      } else {
        Alert.alert('Erro', err.response?.data?.message || 'Erro ao cadastrar. Verifique sua conexão.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <ScrollView 
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        
        <Text style={styles.title}>Cadastre-se</Text>
        <Text style={styles.subtitle}>Preencha seus dados</Text>

        <TextInput 
          style={styles.input} 
          placeholder="Nome Completo" 
          placeholderTextColor="#999"
          value={form.nome} 
          onChangeText={(t: string) => updateForm('nome', t)}
          editable={!isLoading}
        />
        
        <TextInput 
          style={styles.input} 
          placeholder="Email" 
          placeholderTextColor="#999"
          value={form.email} 
          onChangeText={(t: string) => updateForm('email', t)}
          keyboardType="email-address" 
          autoCapitalize="none"
          editable={!isLoading}
        />
        
        <TextInput 
          style={styles.input} 
          placeholder="Idade" 
          placeholderTextColor="#999"
          value={form.idade} 
          onChangeText={(t: string) => updateForm('idade', t.replace(/\D/g, ''))}
          keyboardType="numeric" 
          maxLength={3}
          editable={!isLoading}
        />
        
        <TextInput 
          style={styles.input} 
          placeholder="Senha" 
          placeholderTextColor="#999"
          secureTextEntry 
          value={form.password} 
          onChangeText={(t: string) => updateForm('password', t)}
          editable={!isLoading}
        />
        
        <TextInput 
          style={styles.input} 
          placeholder="Confirmar Senha" 
          placeholderTextColor="#999"
          secureTextEntry 
          value={form.confirmPassword} 
          onChangeText={(t: string) => updateForm('confirmPassword', t)}
          editable={!isLoading}
        />

        <TouchableOpacity style={[styles.registerButton, isLoading && styles.registerButtonDisabled]} onPress={handleRegister} disabled={isLoading}>
          <Text style={styles.registerButtonText}>{isLoading ? 'Cadastrando...' : 'Cadastrar'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => !isLoading && router.back()}>
          <Text style={styles.loginLink}>Já tem uma conta? Faça login</Text>
        </TouchableOpacity>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  content: { 
    flexGrow: 1, 
    justifyContent: 'center',
    padding: 24, 
    gap: 12, 
    paddingBottom: 40 
  },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, textAlign: 'center', marginBottom: 20, color: '#666' },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 0,
  },
  logo: {
    width: 150,
    height: 150,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#1a1a1a',
  },
  registerButton: {
    height: 50,
    backgroundColor: '#555a5fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  registerButtonDisabled: { backgroundColor: '#ccc' },
  registerButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  loginLink: { color: '#000204ff', textAlign: 'center', marginTop: 16 },
});

export default Register;
