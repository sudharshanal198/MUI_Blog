import { Container } from '@mui/material';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Post from './components/Post';
import Detail from './components/Detail';
import Details from './components/Details';
function App() {
  return (
    <Router>
      <Container>
        <Header />
        <Routes>
          <Route path="/" element={<Post />} />
          <Route path="/Detail" element={<Detail />} />
          <Route path='/Details'element={<Details />}/>
        </Routes>
      </Container>
    </Router>
  );
}
export default App;