import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Container from './Container';
import { Footer } from './Footer';
import { Message } from '../types/chat';
import { loadChatHistory, sendChatMessage, addMessageToHistory, clearChatHistory } from '../api/chat';

function Chat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const scrollViewRef = useRef<ScrollView>(null);

  
  useEffect(() => {
    loadHistory();
  }, []);

 
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const loadHistory = async () => {
    try {
      setIsInitializing(true);
      const history = await loadChatHistory();
      
      if (history.length === 0) {
       
        const welcomeMessage: Message = {
          id: '1',
          text: 'Olá! Sou Lume, seu coach de bem-estar emocional. 🌟 Estou aqui para ouvir sobre seus sentimentos, oferecer suporte e ajudar você a cultivar uma melhor relação com suas emoções. Como você está se sentindo hoje?',
          sender: 'ia',
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
       
      } else {
        setMessages(history);
      }
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
      Alert.alert('Erro', 'Falha ao carregar histórico de chat');
    } finally {
      setIsInitializing(false);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) {
      return;
    }

    const userText = message.trim();
    setMessage('');
    setIsLoading(true);

    try {
      // Add user message
      let updatedMessages = await addMessageToHistory(messages, userText, 'user');
      setMessages(updatedMessages);

      // Get AI response
      const aiResponse = await sendChatMessage(userText, updatedMessages);

      // Add AI message
      updatedMessages = await addMessageToHistory(updatedMessages, aiResponse, 'ia');
      setMessages(updatedMessages);
    } catch (error: any) {
      const errorMessage = error?.message || 'Erro ao enviar mensagem';
      
      // Show user-friendly error
      if (errorMessage.includes('API key')) {
        Alert.alert(
          'Configuração Necessária',
          'Para usar o chat, você precisa:\n\n1. Ir em https://aistudio.google.com/app/apikey\n2. Criar uma chave Gemini API gratuita\n3. Adicionar em .env: GEMINI_API_KEY=sua_chave\n4. Reiniciar o app',
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert('Erro', errorMessage, [{ text: 'OK' }]);
      }

      console.error('Erro ao enviar mensagem:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Limpar Histórico',
      'Tem certeza que deseja limpar todo o histórico de chat?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearChatHistory();
              const welcomeMessage: Message = {
                id: '1',
                text: 'Olá! Sou Lume, seu coach de bem-estar emocional. \n🌟 Estou aqui para ouvir sobre seus sentimentos, oferecer suporte e ajudar você a cultivar uma melhor relação com suas emoções. Como você está se sentindo hoje?',
                sender: 'ia',
                timestamp: new Date(),
              };
              setMessages([welcomeMessage]);
            } catch (error) {
              Alert.alert('Erro', 'Falha ao limpar histórico');
            }
          },
        },
      ]
    );
  };

  if (isInitializing) {
    return (
      <Container>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#555a5fff" />
          <Text style={styles.loadingText}>Carregando histórico...</Text>
        </View>
      </Container>
    );
  }

  return (
    <Container>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💬 Chat com a Lume</Text>
        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClearHistory}
        >
          <Ionicons name="trash-outline" size={20} color="#FF3B30" />
          <Text style={styles.clearButtonText}>Limpar</Text>
        </TouchableOpacity>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 80}
      >

      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.messageBubble,
              msg.sender === 'user'
                ? styles.userMessage
                : styles.iaMessage,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                msg.sender === 'user'
                  ? styles.userMessageText
                  : styles.iaMessageText,
              ]}
            >
              {msg.text}
            </Text>
            <Text
              style={[
                styles.timestamp,
                msg.sender === 'user'
                  ? styles.userTimestamp
                  : styles.iaTimestamp,
              ]}
            >
              {new Date(msg.timestamp).toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
        ))}
        {isLoading && (
          <View style={[styles.messageBubble, styles.iaMessage]}>
            <View style={styles.typingIndicator}>
              <View style={styles.typingDot} />
              <View style={styles.typingDot} />
              <View style={styles.typingDot} />
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Converse comigo sobre seus sentimentos..."
          placeholderTextColor="#999"
          value={message}
          onChangeText={setMessage}
          multiline
          maxLength={2000}
          editable={!isLoading}
        />
        <TouchableOpacity
          style={[styles.sendButton, isLoading && styles.sendButtonDisabled]}
          onPress={handleSendMessage}
          disabled={isLoading || !message.trim()}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Ionicons name="send" size={20} color="#fff" />
          )}
        </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
      <Footer />
    </Container>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  centerContainer: {
    
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: '#666',
  },
  header: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 11,
    color: '#999',
    marginTop: 1,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FFE5E1',
  },
  clearButtonText: {
    color: '#FF3B30',
    fontSize: 12,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 10,
  },
  messageBubble: {
    maxWidth: '85%',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#555a5fff',
  },
  iaMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f5f5f5',
  },
  messageText: {
    fontSize: 13,
    lineHeight: 18,
  },
  userMessageText: {
    color: '#fff',
  },
  iaMessageText: {
    color: '#333',
  },
  timestamp: {
    fontSize: 10,
    marginTop: 4,
  },
  userTimestamp: {
    color: '#e0d7ff',
  },
  iaTimestamp: {
    color: '#999',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#999',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingBottom: 16,
    paddingHorizontal: 10,
    gap: 6,
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: '#333',
    maxHeight: 80,
  },
  sendButton: {
    backgroundColor: '#555a5fff',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});

export default Chat;
