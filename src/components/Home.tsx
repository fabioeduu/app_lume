import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Container from './Container';

function Home() {
  const router = useRouter();

  return (
    <Container>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo ao Lume</Text>
          <Text style={styles.subtitle}>
            Lume — apoio emocional inteligente para sua rotina no trabalho!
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
            onPress={() => router.push('/checkin')}
          >
            <Text style={styles.buttonEmoji}>😊</Text>
            <Text style={styles.buttonText}>Check-in Emocional</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navButton}
            onPress={() => router.push('/chat')}
          >
            <Text style={styles.buttonEmoji}>💬</Text>
            <Text style={styles.buttonText}>Coach IA</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navButton}
            onPress={() => router.push('/perfil')}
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
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 20,
    gap: 16,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  buttonContainer: {
    gap: 12,
  },
  navButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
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
    fontSize: 32,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
  },
});

Home.displayName = 'Home';

export default Home;
