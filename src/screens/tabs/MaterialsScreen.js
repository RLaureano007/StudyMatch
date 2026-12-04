import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { appStyles as styles } from '../../styles/appStyles';

export default function MaterialsScreen({ materials, setMaterials }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [link, setLink] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const resetForm = () => {
    setTitle('');
    setSubject('');
    setLink('');
    setEditingId(null);
    setError('');
  };

  const saveMaterial = () => {
    if (!title.trim() || !subject.trim()) {
      setError('Informe o título e a matéria do material.');
      return;
    }
    if (link.trim() && !/^https?:\/\/\S+$/i.test(link.trim())) {
      setError('O link deve começar com http:// ou https://.');
      return;
    }

    const material = {
      id: editingId || `material-${Date.now()}`,
      title: title.trim(),
      subject: subject.trim(),
      link: link.trim(),
    };
    if (editingId) {
      setMaterials((current) => current.map((item) => item.id === editingId ? material : item));
    } else {
      setMaterials((current) => [material, ...current]);
    }
    resetForm();
  };

  const editMaterial = (material) => {
    setTitle(material.title);
    setSubject(material.subject);
    setLink(material.link);
    setEditingId(material.id);
    setError('');
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>{editingId ? 'Editar Material' : 'Publicar Material'}</Text>
      <View style={styles.formCard}>
        <TextInput value={title} onChangeText={setTitle} placeholder="Título do material" placeholderTextColor="#A3A3A3" style={styles.appInput} />
        <TextInput value={subject} onChangeText={setSubject} placeholder="Matéria" placeholderTextColor="#A3A3A3" style={styles.appInput} />
        <TextInput value={link} onChangeText={setLink} placeholder="URL / Link (opcional)" placeholderTextColor="#A3A3A3" style={styles.appInput} autoCapitalize="none" keyboardType="url" />
        {error ? <Text style={styles.formError}>{error}</Text> : null}
        <Pressable style={styles.appPrimaryButton} onPress={saveMaterial} accessibilityRole="button">
          <Text style={styles.appPrimaryText}>{editingId ? 'Salvar alterações' : 'Publicar Material'}</Text>
        </Pressable>
        {editingId ? (
          <Pressable style={styles.cancelButton} onPress={resetForm} accessibilityRole="button">
            <Text style={styles.cancelButtonText}>Cancelar edição</Text>
          </Pressable>
        ) : null}
      </View>

      <Text style={styles.subsectionTitle}>Materiais publicados ({materials.length})</Text>
      {materials.length ? materials.map((material) => (
        <View key={material.id} style={styles.itemCard}>
          <Text style={styles.cardTitleSmall}>{material.title}</Text>
          <Text style={styles.cardCaption}>{material.subject}</Text>
          {material.link ? <Text style={styles.linkText}>{material.link}</Text> : null}
          <View style={styles.itemActions}>
            <Pressable onPress={() => editMaterial(material)} accessibilityRole="button">
              <Text style={styles.blueAction}>Editar</Text>
            </Pressable>
            <Pressable onPress={() => {
              setMaterials((current) => current.filter((item) => item.id !== material.id));
              if (editingId === material.id) resetForm();
            }} accessibilityRole="button">
              <Text style={styles.redAction}>Excluir</Text>
            </Pressable>
          </View>
        </View>
      )) : <Text style={styles.emptyState}>Nenhum material publicado. Compartilhe um recurso!</Text>}
    </View>
  );
}
