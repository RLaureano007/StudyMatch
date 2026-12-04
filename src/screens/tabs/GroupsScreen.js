import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { appStyles as styles } from '../../styles/appStyles';

export default function GroupsScreen({ groups, setGroups }) {
  const [groupName, setGroupName] = useState('');
  const [subject, setSubject] = useState('');
  const [meetingLink, setMeetingLink] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const resetForm = () => {
    setGroupName('');
    setSubject('');
    setMeetingLink('');
    setEditingId(null);
    setError('');
  };

  const saveGroup = () => {
    if (!groupName.trim() || !subject.trim()) {
      setError('Informe o nome do grupo e a matéria.');
      return;
    }

    const group = {
      id: editingId || `group-${Date.now()}`,
      name: groupName.trim(),
      subject: subject.trim(),
      link: meetingLink.trim(),
    };
    if (editingId) {
      setGroups((current) => current.map((item) => item.id === editingId ? group : item));
    } else {
      setGroups((current) => [group, ...current]);
    }
    resetForm();
  };

  const editGroup = (group) => {
    setGroupName(group.name);
    setSubject(group.subject);
    setMeetingLink(group.link);
    setEditingId(group.id);
    setError('');
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>{editingId ? 'Editar Grupo de Estudo' : 'Criar Grupo de Estudo'}</Text>
      <View style={styles.formCard}>
        <TextInput value={groupName} onChangeText={setGroupName} placeholder="Nome do grupo" placeholderTextColor="#A3A3A3" style={styles.appInput} />
        <TextInput value={subject} onChangeText={setSubject} placeholder="Matéria" placeholderTextColor="#A3A3A3" style={styles.appInput} />
        <TextInput value={meetingLink} onChangeText={setMeetingLink} placeholder="Link da reunião (opcional)" placeholderTextColor="#A3A3A3" style={styles.appInput} autoCapitalize="none" keyboardType="url" />
        {error ? <Text style={styles.formError}>{error}</Text> : null}
        <Pressable style={styles.appPrimaryButton} onPress={saveGroup} accessibilityRole="button">
          <Text style={styles.appPrimaryText}>{editingId ? 'Salvar alterações' : 'Criar Grupo'}</Text>
        </Pressable>
        {editingId ? (
          <Pressable style={styles.cancelButton} onPress={resetForm} accessibilityRole="button">
            <Text style={styles.cancelButtonText}>Cancelar edição</Text>
          </Pressable>
        ) : null}
      </View>

      <Text style={styles.subsectionTitle}>Grupos ativos ({groups.length})</Text>
      {groups.length ? groups.map((group) => (
        <View key={group.id} style={styles.itemCard}>
          <Text style={styles.cardTitleSmall}>{group.name}</Text>
          <Text style={styles.cardCaption}>{group.subject}</Text>
          {group.link ? <Text style={styles.linkText}>{group.link}</Text> : null}
          <View style={styles.itemActions}>
            <Pressable onPress={() => editGroup(group)} accessibilityRole="button">
              <Text style={styles.blueAction}>Editar</Text>
            </Pressable>
            <Pressable onPress={() => {
              setGroups((current) => current.filter((item) => item.id !== group.id));
              if (editingId === group.id) resetForm();
            }} accessibilityRole="button">
              <Text style={styles.redAction}>Excluir</Text>
            </Pressable>
          </View>
        </View>
      )) : <Text style={styles.emptyState}>Nenhum grupo ativo. Crie o primeiro!</Text>}
    </View>
  );
}
