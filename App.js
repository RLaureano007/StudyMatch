import { useState } from 'react';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import MainAppScreen from './src/screens/MainAppScreen';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [activeTab, setActiveTab] = useState('partners');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [profile, setProfile] = useState({
    course: 'Desenvolvimento de Sistemas',
    subject: 'Banco de Dados',
    difficulty: true,
    skills: ['Lógica de programação', 'JavaScript'],
    interests: ['Banco de dados', 'Desenvolvimento web'],
  });
  const [groups, setGroups] = useState([
    { id: 'group-1', name: 'Revisão de Banco de Dados', subject: 'Banco de Dados', link: 'https://meet.google.com/' },
    { id: 'group-2', name: 'Programação em equipe', subject: 'Desenvolvimento de Sistemas', link: 'https://meet.google.com/' },
  ]);
  const [materials, setMaterials] = useState([
    { id: 'material-1', title: 'Resumo de SQL', subject: 'Banco de Dados', link: 'https://docs.google.com/' },
    { id: 'material-2', title: 'Exercícios de lógica', subject: 'Lógica de Programação', link: 'https://drive.google.com/' },
  ]);
  const [connectedPartners, setConnectedPartners] = useState([]);

  const login = () => {
    if (!name.trim() || !email.trim() || !password) {
      setAuthError('Preencha seu nome, e-mail e senha para entrar.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAuthError('Informe um e-mail válido.');
      return;
    }
    setAuthError('');
    setActiveTab('partners');
    setScreen('app');
  };

  const createAccount = () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setAuthError('Preencha todos os campos para criar sua conta.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAuthError('Informe um e-mail válido.');
      return;
    }
    if (password.length < 6) {
      setAuthError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('As senhas não conferem.');
      return;
    }
    setAuthError('');
    setActiveTab('partners');
    setScreen('app');
  };

  if (screen === 'login') {
    return (
      <LoginScreen
        name={name}
        email={email}
        password={password}
        setName={setName}
        setEmail={setEmail}
        setPassword={setPassword}
        error={authError}
        onLogin={login}
        onCreate={() => {
          setAuthError('');
          setScreen('signup');
        }}
      />
    );
  }

  if (screen === 'signup') {
    return (
      <SignupScreen
        name={name}
        email={email}
        password={password}
        setName={setName}
        setEmail={setEmail}
        setPassword={setPassword}
        confirmPassword={confirmPassword}
        setConfirmPassword={setConfirmPassword}
        error={authError}
        onCreate={createAccount}
        onBack={() => {
          setAuthError('');
          setScreen('login');
        }}
      />
    );
  }

  return (
    <MainAppScreen
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={() => {
        setActiveTab('partners');
        setAuthError('');
        setScreen('login');
      }}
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
  );
}
