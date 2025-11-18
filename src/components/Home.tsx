import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Container from './Container';
import { Footer } from './Footer';

function Home() {
  const router = useRouter();

  return (
    <Container>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo ao Lume</Text>
          <Text style={styles.subtitle}>
            Apoio emocional inteligente para sua rotina no trabalho e no dia-a-dia!
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>💡 Dica do Dia</Text>
          <Text style={styles.cardText}>
            Tire um momento para respirar profundamente e verificar seu bem-estar emocional.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => router.navigate('/checkin')}
          >
            <Text style={styles.buttonEmoji}>😊</Text>
            <Text style={styles.buttonText}>Check-in Emocional</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navButton}
            onPress={() => router.navigate('/chat')}
          >
            <Text style={styles.buttonEmoji}>💬</Text>
            <Text style={styles.buttonText}>Coach IA</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navButton}
            onPress={() => router.navigate('/perfil')}
          >
            <Text style={styles.buttonEmoji}>👤</Text>
            <Text style={styles.buttonText}>Meu Perfil</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📋 Próximas Atividades</Text>
          <Text style={styles.cardText}>
            • Check-in emocional diário{'\n'}
            • Chat com IA Coach{'\n'}
            • Acompanhamento do perfil
          </Text>
        </View>
      </View>
      <Footer />
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 60,
    paddingTop: 8,
    justifyContent: 'flex-start',
  },
  logoContainer: {
    marginTop: -80,
    alignItems: 'center',
   
  },
  logo: {
    width: 250,
    height: 150,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
  buttonContainer: {
    gap: 10,
  },
  navButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonEmoji: {
    fontSize: 28,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
  },
});

Home.displayName = 'Home';

export default Home;
