import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { appStyles as styles } from '../styles/appStyles';
import PartnersScreen from './tabs/PartnersScreen';
import GroupsScreen from './tabs/GroupsScreen';
import MaterialsScreen from './tabs/MaterialsScreen';
import ProfileScreen from './tabs/ProfileScreen';

const tabs = [
  { id: 'partners', label: 'PARCEIROS', component: PartnersScreen },
  { id: 'groups', label: 'GRUPOS', component: GroupsScreen },
  { id: 'materials', label: 'MATERIAIS', component: MaterialsScreen },
  { id: 'profile', label: 'PERFIL', component: ProfileScreen },
];

export default function MainAppScreen({
  activeTab,
  setActiveTab,
  onLogout,
  name,
  setName,
  email,
  profile,
  setProfile,
  groups,
  setGroups,
  materials,
  setMaterials,
  connectedPartners,
  setConnectedPartners,
}) {
  const ActiveScreen =
    tabs.find((tab) => tab.id === activeTab)?.component || PartnersScreen;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.logo}>StudyMatch</Text>
          <Pressable style={styles.logoutButton} onPress={onLogout}>
            <Text style={styles.logoutText}>Sair</Text>
          </Pressable>
        </View>

        <View style={styles.tabBar}>
          {tabs.map((tab) => (
            <Pressable
              key={tab.id}
              style={styles.tabButton}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
                {tab.label}
              </Text>
              {activeTab === tab.id && <View style={styles.activeTabUnderline} />}
            </Pressable>
          ))}
        </View>

        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
          showsVerticalScrollIndicator={false}
        >
          <ActiveScreen
            name={name}
            setName={setName}
            email={email}
            profile={profile}
            setProfile={setProfile}
            groups={groups}
            setGroups={setGroups}
            materials={materials}
            setMaterials={setMaterials}
            connectedPartners={connectedPartners}
            setConnectedPartners={setConnectedPartners}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
