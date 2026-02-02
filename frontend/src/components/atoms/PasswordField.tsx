import React from 'react';
import { Input } from 'antd';
import type { PasswordProps } from 'antd/es/input';

interface PasswordFieldProps extends PasswordProps {
  icon?: React.ReactNode;
}

const PasswordField: React.FC<PasswordFieldProps> = ({ icon, ...props }) => {
  return <Input.Password prefix={icon} {...props} />;
};

export default PasswordField;
