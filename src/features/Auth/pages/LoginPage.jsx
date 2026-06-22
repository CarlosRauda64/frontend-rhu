import LoginForm from '../components/LoginForm/LoginForm';

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = '/';
  };

  return <LoginForm onLogin={handleLogin} />;
}
