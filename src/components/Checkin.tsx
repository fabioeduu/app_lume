import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Container from './Container';

function Checkin() {
  const handleCheckIn = () => {
    alert('Check-in emocional registrado!');
  };

  return (
    <Container>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Check-in Emocional</Text>
        <Text style={styles.subtitle}>Como você está se sentindo hoje?</Text>

        <View style={styles.emotionsGrid}>
          <TouchableOpacity style={styles.emotionButton}>
            <Text style={styles.emotionEmoji}>😄</Text>
            <Text style={styles.emotionLabel}>Feliz</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.emotionButton}>
            <Text style={styles.emotionEmoji}>😐</Text>
            <Text style={styles.emotionLabel}>Normal</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.emotionButton}>
            <Text style={styles.emotionEmoji}>😔</Text>
            <Text style={styles.emotionLabel}>Triste</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.emotionButton}>
            <Text style={styles.emotionEmoji}>😤</Text>
            <Text style={styles.emotionLabel}>Frustrado</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notas Adicionais</Text>
          <Text style={styles.cardText}>
            Descreva brevemente como você está se sentindo.
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCheckIn}>
          <Text style={styles.buttonText}>Registrar Check-in</Text>
        </TouchableOpacity>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 20,
    gap: 16,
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
    marginBottom: 16,
  },
  emotionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  emotionButton: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emotionEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  emotionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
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
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

Checkin.displayName = 'Checkin';

export default Checkin;
