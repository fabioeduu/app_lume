import { useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Register from '../../components/Register';

function RegisterScreen() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 10 }}
        >
          <Ionicons name="chevron-back" size={24} color="#7c3aed" />
          <Text style={{ color: '#7c3aed', fontSize: 16, marginLeft: 4 }}>Voltar</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return <Register />;
}

RegisterScreen.displayName = 'RegisterScreen';

export default RegisterScreen;
