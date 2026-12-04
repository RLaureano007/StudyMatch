import { StatusBar } from 'expo-status-bar';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { authStyles as styles } from '../styles/authStyles';

export default function LoginScreen({
  name,
  email,
  password,
  setName,
  setEmail,
  setPassword,
  error,
  onLogin,
  onCreate,
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.screen}>
        <View style={styles.stepBar}>
          <Text style={styles.stepText}>01 - Login e cadastro</Text>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.content}
        >
          <View style={styles.hero}>
            <View style={styles.heroCircleLarge} />
            <View style={styles.heroCircleMedium} />
            <View style={styles.heroCircleSmall} />
            <Text style={styles.title}>StudyMatch</Text>
            <Text style={styles.subtitle}>Conecte-se com parceiros de estudo.</Text>
          </View>

          <View style={styles.card}>
            <TextInput value={name} onChangeText={setName} placeholder="Seu nome" placeholderTextColor="#9A9A9A" style={styles.input} autoCapitalize="words" />
            <TextInput value={email} onChangeText={setEmail} placeholder="E-mail" placeholderTextColor="#9A9A9A" style={styles.input} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
            <TextInput value={password} onChangeText={setPassword} placeholder="Senha" placeholderTextColor="#9A9A9A" style={styles.input} secureTextEntry />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]} onPress={onLogin}>
              <Text style={styles.primaryButtonText}>Entrar</Text>
            </Pressable>

            <Pressable style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]} onPress={onCreate}>
              <Text style={styles.secondaryButtonText}>Criar conta</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
