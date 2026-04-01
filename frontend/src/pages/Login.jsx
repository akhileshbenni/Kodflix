import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="relative w-full h-screen bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841f2ff-32ce-4952-9440-622d103b41bd/82542a3e-7b75-4545-9fd4-9baea46ae486/IN-en-20240108-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/60 sm:bg-black/40"></div>
      
      <div className="absolute top-0 left-0 p-6 px-12 z-50 leading-none">
        <h1 className="text-netflix-red text-4xl font-bold p-2 mb-0 tracking-wide uppercase">Netflix</h1>
      </div>

      <div className="fixed w-full h-full flex justify-center items-center z-40">
        <div className="bg-black/75 p-16 max-w-[450px] w-full rounded-md mt-16">
          <h2 className="text-white text-3xl font-bold mb-8">Sign In</h2>
          
          {error && <div className="bg-[#e87c03] mb-4 p-3 rounded text-white text-sm">{error}</div>}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input 
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 my-2 bg-gray-700/50 rounded text-white focus:outline-none focus:bg-gray-700 placeholder:text-gray-400" 
              type="email" 
              placeholder="Email or phone number" 
              required
            />
            <input 
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 my-2 bg-gray-700/50 rounded text-white focus:outline-none focus:bg-gray-700 placeholder:text-gray-400" 
              type="password" 
              placeholder="Password" 
              required
            />
            <button className="bg-netflix-red py-3 my-6 rounded text-white font-bold hover:bg-[#c11119] transition">
              Sign In
            </button>
          </form>

          <p className="text-gray-400 mt-2 text-sm">
             New to Netflix? <Link to="/signup" className="text-white hover:underline hover:cursor-pointer">Sign up now.</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
