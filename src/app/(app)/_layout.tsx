import { Stack } from 'expo-router';

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerTintColor: '#007AFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Stack.Screen
        name="checkin"
        options={{
          title: 'Check-in Emocional',
        }}
      />
      <Stack.Screen
        name="chat"
        options={{
          title: 'Chat com IA',
        }}
      />
      <Stack.Screen
        name="perfil"
        options={{
          title: 'Meu Perfil',
        }}
      />
    </Stack>
  );
}
