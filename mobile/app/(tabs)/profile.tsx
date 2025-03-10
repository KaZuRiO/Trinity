import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Image, Platform } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useColorScheme } from '@/hooks/useColorScheme';
import ProfileDetails from '@/components/ProfileDetails';
import PurchaseHistory from '@/components/PurchaseHistory';

export default function ProfileScreen() {
  const [view, setView] = useState<'profile' | 'history'>('profile');
  const colorScheme = useColorScheme();

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <ThemedText style={styles.title}>Profile</ThemedText>
      <Image source={require('@/assets/images/image1.png')} style={styles.profileImage} />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, view === 'profile' && styles.activeButton,  { backgroundColor: colorScheme === 'dark' ? '#fff' : '#000' }]}
          onPress={() => setView('profile')}
        >
          <Text style={[styles.buttonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, view === 'history' && styles.activeButton,  { backgroundColor: colorScheme === 'dark' ? '#fff' : '#000' }]}
          onPress={() => setView('history')}
        >
          <Text style={[styles.buttonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>History</Text>
        </TouchableOpacity>
      </View>
      {view === 'profile' ? <ProfileDetails /> : <PurchaseHistory />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 100 : 16,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    paddingTop: 50,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  button: {
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 10,
    backgroundColor: '#ccc',
  },
  activeButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
