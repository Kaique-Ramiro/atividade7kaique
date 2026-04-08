import React from 'react';
import DefaultInput from './DefaultInput';
import DefaultButton from './DefaultButton';

const MainForm = () => {
  return (
    <form className="main-form">
      <DefaultInput label="E-mail" type="email" icon="mail" />
      <DefaultInput label="Senha" type="password" icon="lock" />
      <DefaultButton type="submit">Entrar</DefaultButton>
    </form>
  );
};

export default MainForm;