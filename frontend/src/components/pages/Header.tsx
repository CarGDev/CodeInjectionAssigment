import React from 'react';
import { Typography } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import styles from '@src/styles/Header.module.scss';

const { Title } = Typography;

const pageTitles: Record<string, string> = {
  '/': 'Super Insecure Login',
  '/login': 'Super Insecure Login',
  '/playground': 'Code Playground',
  '/secure/login': 'Secure Login',
  '/secure/playground': 'Secure Code Playground',
};

const Header: React.FC = () => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Super Insecure App';

  return (
    <div className={styles.headerContent}>
      <Title level={2} className={styles.title}>
        {title}
      </Title>
      <nav className={styles.nav}>
        <Link to="/login" className={styles.navLink}>
          Login
        </Link>
        <Link to="/playground" className={styles.navLink}>
          Playground
        </Link>
        <Link to="/secure/login" className={styles.navLink}>
          Login(Secure)
        </Link>
        <Link to="/secure/playground" className={styles.navLink}>
          Playground(Secure)
        </Link>
      </nav>
    </div>
  );
};

export default Header;
