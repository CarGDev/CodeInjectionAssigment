import { Layout } from 'antd';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import styles from '@src/styles/App.module.scss';
import CustomHeader from '@src/components/pages/Header';
import Login from '@src/components/pages/Login';
import CodePlayground from '@src/components/pages/CodePlayground';
import {
  PLAYGROUND_ROUTE,
  LOGIN_SECURE_ROUTE,
  PLAYGROUND_SECURE_ROUTE,
  LOGIN_ROUTE,
} from '@src/constants/app';
const { Header, Content } = Layout;

function App() {
  return (
    <BrowserRouter>
      <Layout className={styles.layout}>
        <Header className={styles.headerStyle}>
          <CustomHeader />
        </Header>
        <Content className={styles.contentStyle}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path={LOGIN_ROUTE} element={<Login />} />
            <Route path={LOGIN_SECURE_ROUTE} element={<Login />} />
            <Route path={PLAYGROUND_ROUTE} element={<CodePlayground />} />
            <Route
              path={PLAYGROUND_SECURE_ROUTE}
              element={<CodePlayground />}
            />
          </Routes>
        </Content>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
