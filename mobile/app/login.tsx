import React from 'react';
import { Image, StyleSheet, Button, TextInput, View } from 'react-native';
import { Link, useNavigation } from 'expo-router';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function Login() {
  const [username, onChangeUsername] = React.useState('');
  const [password, onChangePassword] = React.useState('');
  const themeColor = useThemeColor({ light: "#000000", dark: "#ffffff" }, 'text')

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#f0d44a', dark: '#a39031' }}
      headerImage={
        <Image
          style={styles.headerImage}
          source={require('@/assets/images/caisse.jpg')}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Sign in</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Username</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangeUsername}
            value={username}
            placeholder="Tap here your username"
            keyboardType="default"
            placeholderTextColor={themeColor}
            color={themeColor}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Password</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangePassword}
            value={password}
            placeholder="Tap here your password"
            keyboardType="default"
            textContentType='password'
            placeholderTextColor={themeColor}
            color={themeColor}
            style={styles.input}
          />
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainerButton}>
        <Link href="/">
          <View style={styles.buttonlogin}>
            <ThemedText type="defaultSemiBold">Log In</ThemedText>
          </View>
        </Link>
        <ThemedText type="default">Or</ThemedText>
        <Link href="/register">
          <View style={styles.buttonregister}>
            <ThemedText type="defaultSemiBold">Register</ThemedText>
          </View>
        </Link>
      </ThemedView>

    </ParallaxScrollView>
  );
}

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
  buttonlogin: {
    backgroundColor: '#fcba03',
    justifyContent: "center",
    height: 40,
    width: 100,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: "center",
    verticalAlign: "middle"
  },
  buttonregister: {
    backgroundColor:'#ead25e',
    justifyContent: "center",
    height: 40,
    width: 100,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: "center",
    verticalAlign: "middle"
  },
  input: {
  borderColor: '#757d77',
  paddingLeft: 10,
  height: 50,
  width: "100%",
  borderWidth: 1,
  borderRadius: 5,
}

});
