import React from 'react';
import LoginForm from '@src/components/organisms/LoginForm';
import styles from '@src/styles/Login.module.scss';

const Login: React.FC = () => {
  return (
    <div className={styles.loginContainer}>
      <LoginForm />
    </div>
  );
};

export default Login;
