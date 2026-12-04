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

export default function SignupScreen({
  name,
  email,
  password,
  confirmPassword,
  setName,
  setEmail,
  setPassword,
  setConfirmPassword,
  error,
  onCreate,
  onBack,
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.screen}>
        <View style={styles.stepBar}>
          <Text style={styles.stepText}>01 - Cadastro</Text>
        </View>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
          <View style={[styles.hero, styles.signupHero]}>
            <Text style={styles.title}>Criar conta</Text>
            <Text style={styles.subtitle}>Comece a encontrar parceiros de estudo.</Text>
          </View>

          <View style={[styles.card, styles.signupCard]}>
            <TextInput value={name} onChangeText={setName} placeholder="Seu nome" placeholderTextColor="#9A9A9A" style={styles.input} autoCapitalize="words" />
            <TextInput value={email} onChangeText={setEmail} placeholder="E-mail" placeholderTextColor="#9A9A9A" style={styles.input} keyboardType="email-address" autoCapitalize="none" />
            <TextInput value={password} onChangeText={setPassword} placeholder="Senha" placeholderTextColor="#9A9A9A" style={styles.input} secureTextEntry />
            <TextInput value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Confirmar senha" placeholderTextColor="#9A9A9A" style={styles.input} secureTextEntry />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]} onPress={onCreate}>
              <Text style={styles.primaryButtonText}>Criar conta</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]} onPress={onBack}>
              <Text style={styles.secondaryButtonText}>Voltar para login</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
