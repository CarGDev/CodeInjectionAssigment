import React from 'react';
import { Input } from 'antd';
import type { InputProps } from 'antd';

interface InputFieldProps extends InputProps {
  icon?: React.ReactNode;
}

const InputField: React.FC<InputFieldProps> = ({ icon, ...props }) => {
  return <Input prefix={icon} {...props} />;
};

export default InputField;
