import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0, answer: "" });
  const [captchaInput, setCaptchaInput] = useState("");

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ num1, num2, answer: (num1 + num2).toString() });
    setCaptchaInput("");
  };

  useState(() => {
    generateCaptcha();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (captchaInput !== captcha.answer) {
      alert('Incorrect captcha. Please try again.');
      generateCaptcha();
      return;
    }
    
    try {
      if ((email === 'admin' && password === 'admin') || (email === 'admin123@gmail.com' && password === 'admin')) {
        localStorage.setItem('isAdmin', 'true');
        window.location.reload();
        return;
      }
      
      localStorage.setItem('isAdmin', 'false');
      localStorage.setItem('userEmail', email);
      
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      alert(error.message);
      generateCaptcha();
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <h1 className="app-title">Academic Conference Management</h1>
        <p className="app-subtitle">Streamline your academic journey</p>
      </div>
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{isSignup ? "Sign Up" : "Login"}</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="captcha-section">
          <div className="captcha-question">
            <span>What is {captcha.num1} + {captcha.num2}?</span>
            <button type="button" onClick={generateCaptcha} className="refresh-captcha">
              🔄
            </button>
          </div>
          <input
            type="number"
            placeholder="Enter answer"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            required
            className="captcha-input"
          />
        </div>
        <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
        <p onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "Already have an account? Login" : "Don't have an account? Sign Up"}
        </p>
      </form>
    </div>
  );
}

export default Login;