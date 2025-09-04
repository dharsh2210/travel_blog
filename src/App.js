import './App.css';
import {Container, InputAdornment } from '@mui/material';
// import SendIcon from '@mui/icons-material/Send';
// import DeleteIcon from '@mui/icons-material/Delete';
import Header from './components/Header';
import Post from './components/Post';
// import Formbootstrap from './components/Form_bootstrap';
// import Formmui from './components/Formmui';
// import InputAdornments from './components/TextFeild';
function App() {
  return (
    <Container>
      <Header />
      <Post />
      {/* <Formbootstrap />
      <Formmui />
      <InputAdornments /> */}
    </Container>
    
  );
}

export default App;
