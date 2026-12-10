import { useEffect, useRef, useState } from 'react';
import { supabase } from './src/lib/supabase';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import MainAppScreen from './src/screens/MainAppScreen';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_PROFILE = {
  course: 'Desenvolvimento de Sistemas',
  subject: 'Banco de Dados',
  difficulty: true,
  skills: ['Lógica de programação', 'JavaScript'],
  interests: ['Banco de dados', 'Desenvolvimento web'],
};

const DEFAULT_GROUPS = [
  { id: 'group-1', name: 'Revisão de Banco de Dados', subject: 'Banco de Dados', link: 'https://meet.google.com/' },
  { id: 'group-2', name: 'Programação em equipe', subject: 'Desenvolvimento de Sistemas', link: 'https://meet.google.com/' },
];

const DEFAULT_MATERIALS = [
  { id: 'material-1', title: 'Resumo de SQL', subject: 'Banco de Dados', link: 'https://docs.google.com/' },
  { id: 'material-2', title: 'Exercícios de lógica', subject: 'Lógica de Programação', link: 'https://drive.google.com/' },
];

function createDefaultProfile() {
  return {
    ...DEFAULT_PROFILE,
    skills: [...DEFAULT_PROFILE.skills],
    interests: [...DEFAULT_PROFILE.interests],
  };
}

function translateAuthError(error, fallbackMessage) {
  const message = error?.message?.toLowerCase() || '';

  if (message.includes('invalid login credentials')) {
    return 'E-mail ou senha incorretos.';
  }
  if (message.includes('email not confirmed')) {
    return 'Confirme seu e-mail antes de entrar.';
  }
  if (message.includes('user already registered')) {
    return 'Este e-mail já está cadastrado.';
  }
  if (message.includes('password should be at least')) {
    return 'A senha deve ter pelo menos 6 caracteres.';
  }
  if (
    error?.code === 'email_address_invalid' ||
    message.includes('unable to validate email address') ||
    message.includes('invalid email') ||
    (message.includes('email address') && message.includes('is invalid'))
  ) {
    return 'Este e-mail foi recusado pelo Supabase (verifique se o e-mail é válido ou desative "Confirm email" no painel do Supabase).';
  }
  if (message.includes('too many requests') || message.includes('rate limit')) {
    return 'Muitas tentativas. Aguarde um instante e tente novamente.';
  }

  return error?.message || fallbackMessage;
}

function getDisplayName(user) {
  const metadataName = user?.user_metadata?.full_name || user?.user_metadata?.name;
  if (typeof metadataName === 'string' && metadataName.trim()) {
    return metadataName.trim();
  }
  if (typeof user?.email === 'string' && user.email.includes('@')) {
    return user.email.split('@')[0];
  }
  return '';
}

function getUserConnectedPartners(user) {
  const saved = user?.user_metadata?.connected_partners;
  return Array.isArray(saved) ? saved : [];
}

export default function App() {
  const [screen, setScreen] = useState('login');
  const [activeTab, setActiveTab] = useState('partners');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [profile, setProfile] = useState(createDefaultProfile);
  const [groups, setGroups] = useState(DEFAULT_GROUPS);
  const [materials, setMaterials] = useState(DEFAULT_MATERIALS);
  const [connectedPartners, setConnectedPartnersState] = useState([]);
  const currentUserIdRef = useRef(null);

  const resetUserState = () => {
    currentUserIdRef.current = null;
    setName('');
    setPassword('');
    setConfirmPassword('');
    setProfile(createDefaultProfile());
    setGroups(DEFAULT_GROUPS);
    setMaterials(DEFAULT_MATERIALS);
    setConnectedPartnersState([]);
    setActiveTab('partners');
  };

  const applyAuthenticatedUser = (user, { navigateToApp = true } = {}) => {
    const isNewUser = currentUserIdRef.current !== user?.id;
    currentUserIdRef.current = user?.id ?? null;

    setName(getDisplayName(user));
    setEmail(user?.email ?? '');
    setConnectedPartnersState(getUserConnectedPartners(user));

    if (isNewUser) {
      setProfile(createDefaultProfile());
      setGroups(DEFAULT_GROUPS);
      setMaterials(DEFAULT_MATERIALS);
    }

    if (navigateToApp) {
      setPassword('');
      setConfirmPassword('');
      setAuthError('');
      setAuthMessage('');
      setActiveTab('partners');
      setScreen('app');
    }
  };

  const setConnectedPartners = (updater) => {
    setConnectedPartnersState((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater;
      if (currentUserIdRef.current) {
        supabase.auth.updateUser({
          data: { connected_partners: next },
        });
      }
      return next;
    });
  };

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted || !session?.user) return;
      applyAuthenticatedUser(session.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === 'SIGNED_OUT') {
        resetUserState();
        setScreen('login');
        return;
      }
      if (event === 'USER_UPDATED' || event === 'TOKEN_REFRESHED') {
        if (session?.user) {
          applyAuthenticatedUser(session.user, { navigateToApp: false });
        }
        return;
      }
      if (session?.user) {
        applyAuthenticatedUser(session.user);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = async () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setAuthError('Preencha seu e-mail e senha para entrar.');
      return;
    }
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      setAuthError('Informe um e-mail válido.');
      return;
    }

    setAuthLoading(true);
    setAuthError('');
    setAuthMessage('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

      if (error) {
        setAuthError(translateAuthError(error, 'Não foi possível entrar.'));
        return;
      }

      if (!data?.session || !data?.user) {
        setAuthError('Sessão inválida. Tente entrar novamente.');
        return;
      }

      applyAuthenticatedUser(data.user);
    } catch {
      setAuthError('Erro de conexão ao tentar entrar. Tente novamente.');
    } finally {
      setAuthLoading(false);
    }
  };

  const createAccount = async () => {
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail || !password || !confirmPassword) {
      setAuthError('Preencha todos os campos para criar sua conta.');
      return;
    }
    if (!EMAIL_REGEX.test(normalizedEmail)) {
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

    setAuthLoading(true);
    setAuthError('');
    setAuthMessage('');

    try {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: {
            full_name: trimmedName,
            name: trimmedName,
          },
        },
      });

      if (error) {
        setAuthError(translateAuthError(error, 'Não foi possível criar sua conta.'));
        return;
      }

      if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setAuthError('Este e-mail já está cadastrado.');
        return;
      }

      if (data?.session && data?.user) {
        applyAuthenticatedUser(data.user);
        return;
      }

      setPassword('');
      setConfirmPassword('');
      setAuthMessage('Conta criada! Verifique seu e-mail para confirmar o cadastro antes de entrar.');
      setScreen('login');
    } catch {
      setAuthError('Erro de conexão ao criar conta. Tente novamente.');
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } finally {
      resetUserState();
      setAuthError('');
      setAuthMessage('');
      setScreen('login');
    }
  };

  if (screen === 'login') {
    return (
      <LoginScreen
        email={email}
        password={password}
        setEmail={setEmail}
        setPassword={setPassword}
        error={authError}
        infoMessage={authMessage}
        loading={authLoading}
        onLogin={login}
        onCreate={() => {
          setAuthError('');
          setAuthMessage('');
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
        loading={authLoading}
        onCreate={createAccount}
        onBack={() => {
          setAuthError('');
          setAuthMessage('');
          setScreen('login');
        }}
      />
    );
  }

  return (
    <MainAppScreen
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={logout}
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
