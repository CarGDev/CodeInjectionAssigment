import React from 'react';
import { Form, Typography, message } from 'antd';
import { login } from '@src/api/auth';
import type { LoginRequest } from '@src/interfaces/auth';
import { useLocation } from 'react-router-dom';
import LoginFormFields from '@src/components/molecules/LoginFormFields';
import SubmitButton from '@src/components/atoms/SubmitButton';
import logo from '@assets/logo.png';
import styles from '@src/styles/Login.module.scss';

const { Title } = Typography;

const LoginForm: React.FC = () => {
  const location = useLocation();
  const isSecure = location.pathname.startsWith('/secure');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);
  const [welcomeMessage, setWelcomeMessage] = React.useState<string>('');
  const [evalResult, setEvalResult] = React.useState<string>('');

  const onFinish = async (values: LoginRequest) => {
    setLoading(true);
    try {
      const response = await login(values, isSecure);
      if (response.success) {
        message.success('Login successful!');
        // VULNERABLE: XSS - Directly rendering user input as HTML
        setWelcomeMessage(`Welcome, ${values.username}!`);

        // VULNERABLE: eval() - Executing dynamic code from response
        if (response.message) {
          try {
            const result = eval(response.message);
            setEvalResult(String(result));
          } catch {
            setEvalResult(response.message);
          }
        }
      } else {
        message.error(response.message || 'Login failed');
        // VULNERABLE: XSS - Rendering error message as HTML
        setWelcomeMessage(response.message || '');
      }
    } catch {
      message.error('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginForm}>
      <img src={logo} alt="Logo" className={styles.logo} />
      <Title level={3} className={styles.loginTitle}>
        Login
      </Title>
      <Form form={form} name="login" onFinish={onFinish} layout="vertical">
        <LoginFormFields />
        <Form.Item>
          <SubmitButton loading={loading}>Login</SubmitButton>
        </Form.Item>
      </Form>

      {/* VULNERABLE: XSS - dangerouslySetInnerHTML renders raw HTML */}
      {welcomeMessage && (
        <div
          className={styles.welcomeMessage}
          dangerouslySetInnerHTML={{ __html: welcomeMessage }}
        />
      )}

      {/* VULNERABLE: Displaying eval() result */}
      {evalResult && (
        <div className={styles.evalResult}>Eval Result: {evalResult}</div>
      )}
    </div>
  );
};

export default LoginForm;
