import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';
function Protected({children}:{children:React.ReactNode}) { return localStorage.getItem('portfolio_token') ? <>{children}</> : <Navigate to="/admin/login" replace />; }
export default function App(){ return <Routes><Route path="/" element={<Home/>}/><Route path="/admin/login" element={<Login/>}/><Route path="/admin" element={<Protected><Dashboard/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>; }
