import React, { FC, ButtonHTMLAttributes } from 'react';
import s from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

export const Button: FC<ButtonProps> = ({ children, className, ...props }) => (
  <button className={s.button} {...props}>
    {children}
  </button>
);

