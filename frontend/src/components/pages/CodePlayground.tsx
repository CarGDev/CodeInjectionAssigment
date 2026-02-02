import React from 'react';
import EvalPlayground from '@src/components/molecules/EvalPlayground';
import styles from '@src/styles/Login.module.scss';

const CodePlayground: React.FC = () => {
  return (
    <div className={styles.loginContainer}>
      <EvalPlayground />
    </div>
  );
};

export default CodePlayground;
