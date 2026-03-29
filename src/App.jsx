import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';

function App() {
  return (
    <BrowserRouter>
      <div style={phoneShell}>
        <div style={screen}>
          <Routes>
            <Route path="/" element={<LoginScreen />} />
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
          </Routes>
        </div>
        <div style={tabBar}>
          <Link to="/" style={tab}>Login</Link>
          <Link to="/home" style={tab}>Home</Link>
          <Link to="/profile" style={tab}>Profile</Link>
        </div>
      </div>
    </BrowserRouter>
  );
}

const phoneShell = {
  width: 390,
  height: 844,
  margin: '20px auto',
  border: '10px solid #222',
  borderRadius: 40,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  background: '#fff',
  boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
};
const screen = { flex: 1, overflowY: 'auto' };
const tabBar = {
  display: 'flex',
  justifyContent: 'space-around',
  padding: '12px 0',
  borderTop: '1px solid #eee',
  background: '#fff'
};
const tab = {
  textDecoration: 'none',
  color: '#6C63FF',
  fontSize: 14,
  fontWeight: '500'
};

export default App;