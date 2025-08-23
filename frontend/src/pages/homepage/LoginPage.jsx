import { useState } from 'react'
import { useAuthStore } from '../../../store/authUser';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const { login } = useAuthStore();


  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Email:', email);
    console.log('Password:', password);
    login(email, password);

  };

  return (
    <div>
      <h1>Login Page</h1>
      <p>Welcome to the home page!</p>
      <form onSubmit={handleSubmit} className="search-form flex flex-col items-center border-2 ">
        <input type="text" className='border-2'  onChange={(e) => setEmail(e.target.value)} placeholder="email..." />
        <input type="password" className='border-2'  onChange={(e) => setPassword(e.target.value)} placeholder="password..." />
        {/* <input type="text"  className='border-2' onChange={(e) => setUsername(e.target.value)} placeholder="username..." /> */}
        <button type="submit">login</button>
        <div className='flex '>
        New User ? 
        <a className='text-blue-500 hover:underline' href="/signup"> Sign Up</a>
        </div>
      </form>
    </div>
  )
}

export default LoginPage
