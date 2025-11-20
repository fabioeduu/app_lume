import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Container from './Container';
import { Footer } from './Footer';
import { createCheckin, getCheckinsByUser, deleteCheckin, CheckinData, CreateCheckinDTO, NivelDeEstresse } from '../api/checkin';
import { useAuth } from '../context/AuthContext';

type Emotion = { emoji: string; label: string; id: string; nivel: NivelDeEstresse };
type CheckinType = CheckinData;

//emoções para níveis de estresse
const EMOTIONS: Emotion[] = [
  { emoji: '😄', label: 'Feliz', id: 'feliz', nivel: 'BAIXO' },
  { emoji: '😐', label: 'Normal', id: 'normal', nivel: 'LEVE' },
  { emoji: '😔', label: 'Triste', id: 'triste', nivel: 'MEDIO' },
  { emoji: '😤', label: 'Frustrado', id: 'frustrado', nivel: 'ALTO' },
  { emoji: '😰', label: 'Ansioso', id: 'ansioso', nivel: 'MUITO_ALTO' },
];

const EmotionSelector = ({ selected, onSelect, hideLabels = false }:
   { selected: string | null; onSelect: (id: string) => void; hideLabels?: boolean }) => (
  <View style={styles.emotionsGrid}>
    {EMOTIONS.map(e => (
      <TouchableOpacity key={e.id} style={[styles.emotionButton, 
      selected === e.id && styles.emotionButtonSelected]} onPress={() => onSelect(e.id)}>
        
        <Text style={styles.emotionEmoji}>{e.emoji}</Text>
        {!hideLabels && <Text style={styles.emotionLabel}>{e.label}</Text>}
      </TouchableOpacity>
    ))}
  </View>
);

const getEmoji = (nivel: NivelDeEstresse) => {
  const emotion = EMOTIONS.find(e => e.nivel === nivel);
  return emotion?.emoji || '😐';
};

const getLabel = (nivel: NivelDeEstresse) => {
  const emotion = EMOTIONS.find(e => e.nivel === nivel);
  return emotion?.label || nivel;
};

const CheckinItem = ({
  item,
  onDelete,
}: {
  item: CheckinType;
  onDelete: (id: number) => void;
}) => {
  return (
    <View style={styles.historyItem}>
      <View style={styles.historyItemHeader}>
        <Text style={styles.historyItemEmoji}>{getEmoji(item.nivelEmocional)}</Text>
        <View style={{ flex: 1 }}> 
          <Text style={styles.historyItemLabel}>Nível: {getLabel(item.nivelEmocional)}</Text>
          <Text style={styles.historyItemTime}>
          {new Date(item.dataHora).toLocaleString('pt-BR')}
        </Text>
        </View>
        <View style={styles.historyItemActions}>
          <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.actionButton}>
            <Ionicons name="trash" size={18} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

function Checkin() {
  const { user } = useAuth();
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [checkins, setCheckins] = useState<CheckinType[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (user?.id) {
      loadTodayCheckins();
    }
  }, [user]);

  const loadTodayCheckins = async () => {
    if (!user?.id) return;
    try {
      const allCheckins = await getCheckinsByUser(user.id);
        const today = new Date().toISOString().split('T')[0];
      const todayCheckins = allCheckins.filter(c => {
        const checkinDate = new Date(c.dataHora).toISOString().split('T')[0];
        return checkinDate === today;
      });
      setCheckins(todayCheckins);
    } catch (error) {
      console.error('Erro ao carregar checkins:', error);
       setCheckins([]);
    }
  };

  const handleCheckIn = async () => {
    if (!selectedEmotion) return Alert.alert('Erro', 'Selecione uma emoção');
    
    if (!user) {
      return Alert.alert('Erro', 'Usuário não autenticado. Faça login novamente.');
    }
    
    if (!user.id || user.id === 0) {
      return Alert.alert('Erro', 'ID de usuário inválido. Faça login novamente.');
    }
    
    setIsLoading(true);
    try {
      const emocaoSelecionada = EMOTIONS.find(e => e.id === selectedEmotion);
      const checkinData: CreateCheckinDTO = {
        userId: user.id,
        dataHora: new Date().toISOString(),
        nivelEmocional: emocaoSelecionada?.nivel || 'MEDIO'
      };
      console.log('Enviando checkin:', checkinData);
      await createCheckin(checkinData);
      Alert.alert('Sucesso', 'Check-in registrado!');
      setSelectedEmotion(null);
      setNotes('');
      loadTodayCheckins();
    } catch (error: any) {
      console.error('Erro ao criar checkin:', error);
      
      if (error.response?.status === 403) {
        Alert.alert(
          'Backend Indisponível',
          'O servidor backend não está acessível no momento.',
          [{ text: 'OK' }]
        );
      } else if (error.response?.status === 401) {
        Alert.alert('Erro', 'Sessão expirada. Faça login novamente.');
      } else {
        Alert.alert('Erro', 'Falha ao registrar check-in. Verifique sua conexão.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (id: number) => {
    Alert.alert('Remover', 'Deseja remover este check-in?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteCheckin(id);
            loadTodayCheckins();
          } catch (error) {
            console.error('Erro ao deletar:', error);
            Alert.alert('Erro', 'Falha ao remover.');
          }
        },
      },
    ]);
  };

  return (
    <Container>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 40}
      >
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Check-in Emocional</Text>
          <Text style={styles.subtitle}>Como você está se sentindo hoje?</Text>
          <EmotionSelector selected={selectedEmotion} onSelect={setSelectedEmotion} />
          
          <View style={styles.card}>
            <Text style={styles.cardTitle}> Como se sente? </Text>
            <TextInput style={styles.notesInput} 
            multiline placeholder="Descreva brevemente como você está..." 
            value={notes} onChangeText={setNotes} />
          </View>
          <TouchableOpacity style={[styles.button, isLoading && styles.buttonDisabled]} onPress={handleCheckIn} disabled={isLoading}>
            <Text style={styles.buttonText}>{isLoading ? 'Registrando...' : 'Registrar Check-in'}</Text>
          </TouchableOpacity>
          {checkins.length > 0 && (
            <TouchableOpacity style={styles.historyToggle} 
            onPress={() => setShowHistory(!showHistory)}>
              <Text style={styles.historyToggleText}>{showHistory ? 'Ocultar' : 'Ver'} Check-ins ({checkins.length})</Text>
            </TouchableOpacity>
          )}
          {showHistory && (
            <View style={styles.historyContainer}>
              <Text style={styles.historyTitle}>Check-ins de Hoje</Text>
              {checkins.map(c => (
                <CheckinItem key={c.id} item={c} onDelete={handleDelete} />
              ))}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      <Footer />
    </Container>
  );
}

Checkin.displayName = 'Checkin';
export default Checkin;

const styles = StyleSheet.create({
  content: {
    padding: 16,
    marginTop: 80,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '500',
  },
  emotionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  emotionButton: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  emotionButtonSelected: {
    backgroundColor: '#e9d5ff',
    borderColor: '#555a5fff',
  },
  emotionEmoji: { fontSize: 28, marginBottom: 4 },
  emotionLabel: { fontSize: 11, color: '#666', textAlign: 'center' },

  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#555a5fff',
  },
  cardTitle: { fontSize: 13, fontWeight: '600', marginBottom: 10 },

  intensidadeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  intensidadeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  intensidadeButtonSelected: {
    backgroundColor: '#385d83ff',
    borderColor: '#005BBB',
  },
  intensidadeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  intensidadeTextSelected: {
    color: '#fff',
  },

  notesInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 13,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    minHeight: 80,
  },

  button: {
    backgroundColor: '#555a5fff',
    borderRadius: 8,
    paddingVertical: 12,
    marginBottom: 16,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: '600', textAlign: 'center' },

  historyToggle: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
    marginBottom: 12,
  },
  historyToggleText: {
    color: '#555a5fff',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },

  historyContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
  },
  historyTitle: { fontSize: 14, fontWeight: '600', marginBottom: 12 },

  historyItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#555a5fff',
  },
  historyItemHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  historyItemEmoji: { fontSize: 20, marginRight: 10 },
  historyItemLabel: { fontSize: 13, fontWeight: '600' },
  historyItemTime: { fontSize: 11, color: '#999', marginTop: 2 },
  historyItemNotes: { fontSize: 12, color: '#666', marginLeft: 30 },

  historyItemActions: { flexDirection: 'row', gap: 8 },
  actionButton: { padding: 6, borderRadius: 6, backgroundColor: '#f0f0f0' },

  editLabel: { fontSize: 12, fontWeight: '600', marginBottom: 10 },
  editButtonsContainer: { flexDirection: 'row', gap: 8 },
  editButton: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  saveButton: { backgroundColor: '#555a5fff' },
  cancelButton: { backgroundColor: '#999' },
  editButtonText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
