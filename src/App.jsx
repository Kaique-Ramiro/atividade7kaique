import React from 'react';
import Container from './components/Container';
import MainForm from './components/MainForm';
import './styles/global.css';
import './styles/theme.css';
import './styles/componentStyles.css';

const App = () => {
  return (
    <Container>
      <MainForm />
    </Container>
  );
};

export default App;