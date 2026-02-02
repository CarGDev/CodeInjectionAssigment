import React from 'react';
import { Form } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import InputField from '@src/components/atoms/InputField';
import PasswordField from '@src/components/atoms/PasswordField';

const LoginFormFields: React.FC = () => {
  return (
    <>
      <Form.Item
        name="username"
        rules={[{ required: true, message: 'Please enter your username' }]}
      >
        <InputField icon={<UserOutlined />} placeholder="Username" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Please enter your password' }]}
      >
        <PasswordField icon={<LockOutlined />} placeholder="Password" />
      </Form.Item>
    </>
  );
};

export default LoginFormFields;
