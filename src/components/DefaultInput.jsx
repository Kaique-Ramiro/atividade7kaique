import React from 'react';
import { Mail, Lock } from 'lucide-react';

const DefaultInput = ({ label, type, icon }) => {
  const Icon = icon === 'mail' ? Mail : Lock;
  return (
    <div className="input-wrapper">
      <label>{label}</label>
      <div className="input-container">
        <Icon className="input-icon" />
        <input type={type} placeholder={`Digite seu ${label.toLowerCase()}`} />
      </div>
    </div>
  );
};

export default DefaultInput;