import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ContainerProps {
  children: ReactNode;
}

function Container({ children }: ContainerProps) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { 
    flex: 1 
  },
  container: { 
    flex: 1, 
    padding: 16, 
    alignItems: 'stretch', 
    justifyContent: 'flex-start' 
  }
});

Container.displayName = 'Container';

export default Container;
