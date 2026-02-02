import React from 'react';
import { Form, Input, Typography, Radio } from 'antd';
import { executeCode } from '@src/api/playground';
import SubmitButton from '@src/components/atoms/SubmitButton';
import { useLocation } from 'react-router-dom';
import logo from '@assets/logo.png';
import styles from '@src/styles/Login.module.scss';

const { Title, Text } = Typography;
const { TextArea } = Input;

const EvalPlayground: React.FC = () => {
  const location = useLocation();
  const isSecure = location.pathname.startsWith('/secure');
  const [code, setCode] = React.useState<string>('');
  const [type, setType] = React.useState<'js' | 'sql'>('js');
  const [response, setResponse] = React.useState<string>('');
  const [error, setError] = React.useState<string>('');
  const [loading, setLoading] = React.useState(false);

  const handleExecute = async () => {
    setError('');
    setResponse('');
    setLoading(true);
    try {
      const res = await executeCode({ code }, isSecure);
      setResponse(JSON.stringify(res, null, 2));
    } catch {
      setError('An error occurred while executing code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.evalPlayground}>
      <img src={logo} alt="Logo" className={styles.logo} />
      <Title level={4}>Code Playground</Title>
      <Text type="secondary">Enter code to execute:</Text>
      <Form layout="vertical" onFinish={handleExecute}>
        <Form.Item>
          <TextArea
            rows={4}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={'Enter JavaScript code... e.g., 1 + 1'}
          />
        </Form.Item>
        <Form.Item>
          <SubmitButton loading={loading}>Execute</SubmitButton>
        </Form.Item>
      </Form>

      {response && (
        <div className={styles.resultBox}>
          <Text strong>Response:</Text>
          <TextArea
            rows={6}
            value={response}
            readOnly
            style={{ marginTop: 8, fontFamily: 'monospace' }}
          />
        </div>
      )}

      {error && (
        <div className={styles.errorBox}>
          <Text type="danger">{error}</Text>
        </div>
      )}
    </div>
  );
};

export default EvalPlayground;
