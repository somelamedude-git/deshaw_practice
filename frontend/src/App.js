import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/register';
import Products from './pages/products';
import MyProducts from './pages/MyProducts';
import ProductPage from './pages/by_sell';

function Nav() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('accessToken');
    navigate('/login');
  };

  return (
    <nav>
      <Link to="/products">All Products</Link> |{' '}
      <Link to="/my-products">My Products</Link> |{' '}
      <Link to="/login">Login</Link> |{' '}
      <Link to="/register">Register</Link> |{' '}
      <button onClick={logout}>Logout</button>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <hr />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/my-products" element={<MyProducts />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
