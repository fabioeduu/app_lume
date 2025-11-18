import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';

interface FooterNavItem {
  name: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  route: string;
}

const navItems: FooterNavItem[] = [
  { name: 'Home', icon: 'home', route: '/(app)/index' },
  { name: 'Chat', icon: 'chatbubble', route: '/(app)/chat' },
  { name: 'Check-in', icon: 'checkmark-circle', route: '/(app)/checkin' },
  { name: 'Perfil', icon: 'person', route: '/(app)/perfil' },
];

export function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (route: string) => {
    return pathname.includes(route.replace('/(app)/', '').replace('/(auth)/', ''));
  };

  return (
    <View style={styles.container}>
      {navItems.map((item) => {
        const active = isActive(item.route);
        return (
          <TouchableOpacity
            key={item.route}
            style={styles.navButton}
            onPress={() => router.push(item.route as any)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, active && styles.activeIconContainer]}>
              <Ionicons
                name={item.icon}
                size={24}
                color={active ? '#7c3aed' : '#9ca3af'}
              />
            </View>
            <Text style={[styles.label, active ? styles.activeLabel : styles.inactiveLabel]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeIconContainer: {
    backgroundColor: 'rgba(124, 58, 237, 0.1)',
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
  },
  activeLabel: {
    color: '#7c3aed',
  },
  inactiveLabel: {
    color: '#9ca3af',
  },
});
