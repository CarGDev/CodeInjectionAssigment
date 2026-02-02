import React from 'react';
import { Button } from 'antd';
import type { ButtonProps } from 'antd';

interface SubmitButtonProps extends ButtonProps {
  children: React.ReactNode;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ children, ...props }) => {
  return (
    <Button type="primary" htmlType="submit" block {...props}>
      {children}
    </Button>
  );
};

export default SubmitButton;
