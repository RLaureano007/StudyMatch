import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { appStyles as styles } from '../../styles/appStyles';

export default function ProfileScreen({ name, setName, email, profile, setProfile }) {
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [saved, setSaved] = useState(false);

  const updateProfile = (key, value) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const addTag = (key, value, clearInput) => {
    const tag = value.trim();
    if (!tag || profile[key].some((item) => item.toLowerCase() === tag.toLowerCase())) return;
    updateProfile(key, [...profile[key], tag]);
    clearInput('');
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>Meu Perfil Acadêmico</Text>
      <View style={styles.profileCard}>
        <Text style={styles.fieldLabel}>Nome</Text>
        <TextInput value={name} onChangeText={(value) => { setName(value); setSaved(false); }} style={styles.appInput} placeholder="Seu nome" placeholderTextColor="#A3A3A3" />
        <Text style={styles.fieldLabel}>E-mail</Text>
        <TextInput value={email} editable={false} style={[styles.appInput, styles.disabledInput]} />
        <Text style={styles.fieldLabel}>Curso</Text>
        <TextInput value={profile.course} onChangeText={(value) => updateProfile('course', value)} style={styles.appInput} />
        <Text style={styles.fieldLabel}>Matéria principal</Text>
        <TextInput value={profile.subject} onChangeText={(value) => updateProfile('subject', value)} style={styles.appInput} />

        <Text style={styles.fieldLabel}>Minhas habilidades</Text>
        <View style={styles.tagInputRow}>
          <TextInput value={skillInput} onChangeText={setSkillInput} onSubmitEditing={() => addTag('skills', skillInput, setSkillInput)} placeholder="Ex.: Python" placeholderTextColor="#A3A3A3" style={[styles.appInput, styles.tagTextInput]} returnKeyType="done" />
          <Pressable style={styles.addTagButton} onPress={() => addTag('skills', skillInput, setSkillInput)} accessibilityRole="button" accessibilityLabel="Adicionar habilidade">
            <Text style={styles.addTagText}>+</Text>
          </Pressable>
        </View>
        <View style={styles.tagsRow}>
          {profile.skills.map((skill) => (
            <Pressable key={skill} style={styles.removableTag} onPress={() => updateProfile('skills', profile.skills.filter((item) => item !== skill))} accessibilityRole="button" accessibilityLabel={`Remover habilidade ${skill}`}>
              <Text style={styles.removableTagText}>{skill} ×</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.fieldLabel}>Meus interesses</Text>
        <View style={styles.tagInputRow}>
          <TextInput value={interestInput} onChangeText={setInterestInput} onSubmitEditing={() => addTag('interests', interestInput, setInterestInput)} placeholder="Ex.: Inteligência artificial" placeholderTextColor="#A3A3A3" style={[styles.appInput, styles.tagTextInput]} returnKeyType="done" />
          <Pressable style={styles.addTagButton} onPress={() => addTag('interests', interestInput, setInterestInput)} accessibilityRole="button" accessibilityLabel="Adicionar interesse">
            <Text style={styles.addTagText}>+</Text>
          </Pressable>
        </View>
        <View style={styles.tagsRow}>
          {profile.interests.map((interest) => (
            <Pressable key={interest} style={styles.removableTag} onPress={() => updateProfile('interests', profile.interests.filter((item) => item !== interest))} accessibilityRole="button" accessibilityLabel={`Remover interesse ${interest}`}>
              <Text style={styles.removableTagText}>{interest} ×</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.profileActions}>
        <Pressable style={[styles.profileChoice, profile.difficulty && styles.profileChoiceActive]} onPress={() => updateProfile('difficulty', true)}>
          <Text style={[styles.profileChoiceText, profile.difficulty && styles.profileChoiceTextActive]}>Quero aprender</Text>
        </Pressable>
        <Pressable style={[styles.profileChoice, !profile.difficulty && styles.profileChoiceActive]} onPress={() => updateProfile('difficulty', false)}>
          <Text style={[styles.profileChoiceText, !profile.difficulty && styles.profileChoiceTextActive]}>Posso ensinar</Text>
        </Pressable>
      </View>

      <Pressable style={styles.appPrimaryButton} onPress={() => setSaved(true)} accessibilityRole="button">
        <Text style={styles.appPrimaryText}>{saved ? 'Perfil salvo' : 'Salvar Perfil'}</Text>
      </Pressable>
    </View>
  );
}
