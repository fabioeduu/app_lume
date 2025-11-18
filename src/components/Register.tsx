import { View, Text, TextInput, StyleSheet, Alert, ScrollView, TouchableOpacity,
     TextInputProps, Image, KeyboardAvoidingView } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { createUser, emailExists } from '../api/auth';

function Register() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    cpf: '',
    endereco: '',
    senha: '',
    confirmaSenha: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const updateForm = (key: string, value: string) =>
    setForm({ ...form, [key]: value });

  const formatCPF = (text: string) =>
    text
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{2})$/, '$1-$2')
      .slice(0, 14);

  const validate = () => {
    const { nome, email, cpf, endereco, senha, confirmaSenha } = form;

    if (!nome || !email || !cpf || !endereco || !senha || !confirmaSenha)
      return 'Preencha todos os campos';

    if (senha !== confirmaSenha)
      return 'As senhas não conferem';

    if (senha.length < 6)
      return 'A senha deve ter no mínimo 6 caracteres';

    if (cpf.replace(/\D/g, '').length !== 11)
      return 'CPF deve conter 11 dígitos';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return 'Email inválido';

    return null;
  };

  const handleRegister = async () => {
    const error = validate();
    if (error) return Alert.alert('Erro', error);

    setIsLoading(true);

    try {
      const emailTaken = await emailExists(form.email);
      if (emailTaken) return Alert.alert('Erro', 'Este email já está cadastrado');

      await createUser({
        nome: form.nome.trim(),
        email: form.email.trim(),
        cpf: form.cpf.replace(/\D/g, ''),
        endereco: form.endereco.trim(),
        senha: form.senha,
      });

      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
      router.navigate('/(auth)');
      
    } catch (err) {
      Alert.alert('Erro', err instanceof Error ? err.message : 'Erro ao cadastrar');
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
          placeholder="CPF" 
          placeholderTextColor="#999"
          value={form.cpf} 
          onChangeText={(t: string) => updateForm('cpf', formatCPF(t))}
          keyboardType="numeric" 
          maxLength={14}
          editable={!isLoading}
        />
        
        <TextInput 
          style={[styles.input, { height: 80 }]} 
          placeholder="Endereço" 
          placeholderTextColor="#999"
          value={form.endereco} 
          onChangeText={(t: string) => updateForm('endereco', t)}
          multiline
          editable={!isLoading}
        />

        <TextInput 
          style={styles.input} 
          placeholder="Senha" 
          placeholderTextColor="#999"
          secureTextEntry 
          value={form.senha} 
          onChangeText={(t: string) => updateForm('senha', t)}
          editable={!isLoading}
        />
        
        <TextInput 
          style={styles.input} 
          placeholder="Confirmar Senha" 
          placeholderTextColor="#999"
          secureTextEntry 
          value={form.confirmaSenha} 
          onChangeText={(t: string) => updateForm('confirmaSenha', t)}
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
