import { Pressable, Text, View } from 'react-native';
import { appStyles as styles } from '../../styles/appStyles';

const partners = [
  {
    id: 'ana-silva',
    name: 'Ana Silva',
    course: 'Desenvolvimento de Sistemas',
    subject: 'Banco de Dados',
    skills: ['SQL', 'Modelagem de dados'],
    interests: ['Desenvolvimento web', 'UX'],
    goal: 'Quero aprender',
  },
  {
    id: 'lucas-oliveira',
    name: 'Lucas Oliveira',
    course: 'Ciência da Computação',
    subject: 'Lógica de Programação',
    skills: ['Python', 'Algoritmos'],
    interests: ['Inteligência artificial', 'Jogos'],
    goal: 'Posso ensinar',
  },
  {
    id: 'mariana-santos',
    name: 'Mariana Santos',
    course: 'Desenvolvimento de Sistemas',
    subject: 'Desenvolvimento Web',
    skills: ['HTML e CSS', 'JavaScript'],
    interests: ['Acessibilidade', 'Design'],
    goal: 'Quero aprender',
  },
];

function ProfileTags({ title, items }) {
  return (
    <View style={styles.partnerTagSection}>
      <Text style={styles.partnerTagLabel}>{title}</Text>
      <View style={styles.tagsRow}>
        {items.map((item) => (
          <View key={item} style={styles.topicPill}>
            <Text style={styles.topicText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function PartnersScreen({ connectedPartners, setConnectedPartners }) {
  const toggleConnection = (id) => {
    setConnectedPartners((current) => current.includes(id)
      ? current.filter((partnerId) => partnerId !== id)
      : [...current, id]);
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>Perfis para estudar</Text>
      <Text style={styles.sectionDescription}>Conheça estudantes por curso, habilidades e interesses.</Text>
      {partners.map((partner) => {
        const connected = connectedPartners.includes(partner.id);
        return (
          <View key={partner.id} style={styles.partnerCard}>
            <View style={styles.partnerHeading}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{partner.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</Text>
              </View>
              <View style={styles.partnerIdentity}>
                <Text style={styles.cardTitle}>{partner.name}</Text>
                <Text style={styles.cardCaption}>{partner.course}</Text>
              </View>
            </View>
            <Text style={styles.partnerSubject}>Estuda: {partner.subject} · {partner.goal}</Text>
            <ProfileTags title="HABILIDADES" items={partner.skills} />
            <ProfileTags title="INTERESSES" items={partner.interests} />
            <Pressable
              style={[styles.connectButton, connected && styles.connectedButton]}
              onPress={() => toggleConnection(partner.id)}
              accessibilityRole="button"
            >
              <Text style={[styles.connectButtonText, connected && styles.connectedButtonText]}>
                {connected ? 'Conectado · Remover' : 'Conectar para estudar'}
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
