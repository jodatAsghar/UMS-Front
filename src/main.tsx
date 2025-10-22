import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/app1.scss';
import { BrowserRouter } from 'react-router-dom';
import ErrorBoundary from './components/Layout/ErrorBoundary';
import { AuthProvider } from './hooks/useAuth';

ReactDOM.createRoot(document.getElementById('root')!).render(
    //<React.StrictMode>
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
        <AuthProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </AuthProvider>
    </ErrorBoundary>
    //</React.StrictMode>
);
