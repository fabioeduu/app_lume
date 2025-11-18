import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Container from './Container';
import { Footer } from './Footer';
import { createCheckin, getTodayCheckins, deleteCheckin, updateCheckin } from '../api/checkin';

type Emotion = { emoji: string; label: string; id: string };
type CheckinType = {
  id: string;
  emotion: string;
  emotionLabel: string;
  notes?: string;
  timestamp: string | number;
};

const EMOTIONS = [
  { emoji: '😄', label: 'Feliz', id: 'happy' },
  { emoji: '😐', label: 'Normal', id: 'normal' },
  { emoji: '😔', label: 'Triste', id: 'sad' },
  { emoji: '😤', label: 'Frustrado', id: 'frustrated' },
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

const getEmoji = (id: string) => EMOTIONS.find(e => e.id === id)?.emoji || '';

const CheckinItem = ({
  item,
  editingId,
  editingEmotion,
  editingNotes,
  setEditingEmotion,
  setEditingNotes,
  onEditStart,
  onSave,
  onCancel,
  onDelete,
}: {
  item: CheckinType;
  editingId: string | null;
  editingEmotion: string | null;
  editingNotes: string;
  setEditingEmotion: (id: string) => void;
  setEditingNotes: (notes: string) => void;
  onEditStart: (item: CheckinType) => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: (id: string) => void;
}) => {
  const isEditing = editingId === item.id;
  return (
    <View style={styles.historyItem}>
      {isEditing ? (
        <>
          <Text style={styles.editLabel}>Editando - Selecione nova emoção:</Text>
          <EmotionSelector selected={editingEmotion} onSelect={setEditingEmotion} hideLabels />
          <TextInput style={[styles.notesInput, 
            { marginBottom: 12 }]} multiline numberOfLines={3} 
            value={editingNotes} onChangeText={setEditingNotes} />
          <View style={styles.editButtonsContainer}>
            <TouchableOpacity style={[styles.editButton, styles.saveButton]} onPress={onSave}>
              <Text style={styles.editButtonText}>Salvar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.editButton,
               styles.cancelButton]} onPress={onCancel}>
              <Text style={styles.editButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <View style={styles.historyItemHeader}>
            <Text style={styles.historyItemEmoji}>{getEmoji(item.emotion)}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.historyItemLabel}>{item.emotionLabel}</Text>
              <Text style={styles.historyItemTime}>{new Date(item.timestamp)
              .toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</Text>
            </View>
            <View style={styles.historyItemActions}>
              <TouchableOpacity onPress={() => onEditStart(item)} style={styles.actionButton}>
                <Ionicons name="pencil" size={18} color="#007AFF" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.actionButton}>
                <Ionicons name="trash" size={18} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          </View>
          {item.notes && <Text style={styles.historyItemNotes}>{item.notes}</Text>}
        </>
      )}
    </View>
  );
};

function Checkin() {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [checkins, setCheckins] = useState<CheckinType[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingEmotion, setEditingEmotion] = useState<string | null>(null);
  const [editingNotes, setEditingNotes] = useState('');

  useEffect(() => {
    loadTodayCheckins();
  }, []);

  const loadTodayCheckins = async () => {
    try {
      const today = await getTodayCheckins();
      setCheckins(today);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCheckIn = async () => {
    if (!selectedEmotion) return Alert.alert('Erro', 'Selecione uma emoção');
    setIsLoading(true);
    try {
      const emotion = EMOTIONS.find(e => e.id === selectedEmotion);
      if (!emotion) return;
      await createCheckin(selectedEmotion, emotion.label, notes);
      Alert.alert('Sucesso', 'Check-in registrado!');
      setSelectedEmotion(null);
      setNotes('');
      loadTodayCheckins();
    } catch {
      Alert.alert('Erro', 'Falha ao registrar check-in.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditStart = (c: CheckinType) => {
    setEditingId(c.id);
    setEditingEmotion(c.emotion);
    setEditingNotes(c.notes || '');
  };

  const handleEditSave = async () => {
    if (!editingId || !editingEmotion) return;
    try {
      const emotion = EMOTIONS.find(e => e.id === editingEmotion);
      if (!emotion) return;
      await updateCheckin(editingId, editingEmotion, emotion.label, editingNotes);
      Alert.alert('Sucesso', 'Check-in atualizado!');
      setEditingId(null);
      loadTodayCheckins();
    } catch {
      Alert.alert('Erro', 'Falha ao atualizar.');
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert('Remover', 'Deseja remover este check-in?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteCheckin(id);
            loadTodayCheckins();
          } catch {
            Alert.alert('Erro', 'Falha ao remover.');
          }
        },
      },
    ]);
  };

  return (
    <Container>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.subtitle}>Como você está se sentindo hoje?</Text>
        <EmotionSelector selected={selectedEmotion} onSelect={setSelectedEmotion} />
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notas Adicionais</Text>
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
              <CheckinItem key={c.id} item={c} editingId={editingId}
               editingEmotion={editingEmotion} editingNotes={editingNotes} setEditingEmotion={setEditingEmotion} 
              setEditingNotes={setEditingNotes} onEditStart={handleEditStart} 
              onSave={handleEditSave} onCancel={() => setEditingId(null)} 
              onDelete={handleDelete} />
            ))}
          </View>
        )}
      </ScrollView>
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
  saveButton: { backgroundColor: '#007AFF' },
  cancelButton: { backgroundColor: '#999' },
  editButtonText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
