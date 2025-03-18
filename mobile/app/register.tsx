import React from 'react';
import { Image, StyleSheet, Button, Text, TouchableOpacity, TextInput, View } from 'react-native';
import { Link } from 'expo-router';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function Register() {

  const [firstName, onChangeFirstName] = React.useState('');
  const [lastName, onChangeLastName] = React.useState('');
  const [email, onChangeEmail] = React.useState('');
  const [password, onChangePassword] = React.useState('');
  const [phoneNumber, onChangePhoneNumber] = React.useState('');
  const [adress, onChangeAdress] = React.useState('');
  const [city, onChangeCity] = React.useState('');
  const [country, onChangeCountry] = React.useState('');
  const [zipcode, onChangeZipcode] = React.useState('');
  const colorScheme = useColorScheme();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#f0d44a', dark: '#a39031' }}
      headerImage={
        <Image
          style={styles.headerImage}
          source={require('@/assets/images/caisse.jpg')}
        />
      }>
      {/* Title */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Register</ThemedText>
      </ThemedView>
      {/* Fistname Field*/}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Firstname</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangeFirstName}
            value={firstName}
            placeholder="Tap here your firstName"
            keyboardType="default"
            textContentType="name"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      {/* LastName Field*/}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">LastName</ThemedText>
        <View >
          <TextInput
            editable
            onChangeText={onChangeLastName}
            value={lastName}
            placeholder="Tap here your lastName"
            keyboardType="default"
            textContentType="name"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </View>
      </ThemedView>
      {/* Email Field*/}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Email</ThemedText>
        <ThemedText type="subtitle">
          <TextInput
            editable
            onChangeText={onChangeEmail}
            value={email}
            placeholder="Tap here your email"
            keyboardType="default"
            textContentType="emailAddress"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      {/* Password Field*/}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Password</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangePassword}
            value={password}
            placeholder="Tap here your password"
            keyboardType="default"
            textContentType="password"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      {/* PhoneNumber Field*/}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">PhoneNumber</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangePhoneNumber}
            value={phoneNumber}
            placeholder="Tap here your phoneNumber"
            keyboardType="numeric"
            textContentType="telephoneNumber"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      {/* Adress Field */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Adress</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangeAdress}
            value={adress}
            placeholder="Tap here your adress"
            keyboardType="default"
            textContentType="addressCity"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      {/* City Field */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">City</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangeCity}
            value={city}
            placeholder="Tap here your city"
            keyboardType="default"
            textContentType="addressCity"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      {/* Country Field */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Country</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangeCountry}
            value={country}
            placeholder="Tap here your country"
            keyboardType="default"
            textContentType="countryName"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      {/* Zipcode Field */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Zipcode</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangeZipcode}
            value={zipcode}
            placeholder="Tap here your zipcode"
            keyboardType="numeric"
            textContentType="postalCode"
            placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>

      {/* Button use for register and go to login*/}
      <View style={styles.containerButton}>
        <TouchableOpacity
          style={[styles.buttonRegister, { backgroundColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }, { borderColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>
          <Link href="/login">
            <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>Register</Text>
          </Link>
        </TouchableOpacity>
      </View>
    </ParallaxScrollView>
  );
}
// List of Styles use in the file
const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  stepContainerButton: {
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    alignSelf: "center",
    position: "relative"
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  headerImage: {
    height: "100%",
    width: "100%",
    left: 0,
    bottom: 0,
    position: "absolute"
  },
  input: {
    borderColor: '#757d77',
    paddingLeft: 10,
    height: 50,
    width: "100%",
    borderWidth: 1,
    borderRadius: 5,
  },
  buttonRegister: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
    width: 90
  },
  textStyle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  containerButton: {
    flexDirection: 'column',
    alignItems: 'center'
  },

});
