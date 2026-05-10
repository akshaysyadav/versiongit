import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/authContext';
import AppRoutes from './routes/index';
import { Toaster } from 'react-hot-toast';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#161b22',
              color: '#c9d1d9',
              border: '1px solid #30363d',
            },
          }}
        />
      </Router>
    </AuthProvider>
  );
}

export default App;
