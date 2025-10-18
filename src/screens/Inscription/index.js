import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './index.css';
import {useNavigate} from'react-router-dom';

function SignupForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    phone: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };


  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
      const res = await fetch('https://uborawebtcf-1.onrender.com/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      alert(data.message);
      console.log(formData);
      navigate("/connexion");
    } catch (error) {
      console.error('Erreur :', error);
    }
  };

  return (
    <div className="signup-page">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Créer un compte</h2>

        {/* Email */}
        <div className="form-group">
          <label>Email <span className='star-label'>*</span></label>
          <input
            type="email"
            name='email'
            value={formData.name}
            placeholder="Entrez votre email"
            onChange={handleChange}
            required
          />
        </div>


        {/* username */}
        <div className="form-group">
          <label>Nom d'utilisateur</label>
          <input
            type="text"
            name='username'
            value={formData.name}
            placeholder="Entrez votre nom d'utilisateur"
            onChange={handleChange}
          />
        </div>



        {/* Téléphone */}
        <div className="form-group">
          <label>Numéro de téléphone</label>
          <input
            value={formData.name}
            name='phone'
            onChange={handleChange}
            inputstyle={{
              width: '100%',
              height: '40px',
              fontSize: '16px',
            }}
          />
        </div>

        {/* Mot de passe */}
        <div className="form-group password-group">
          <label>Mot de passe <span className='star-label'>*</span></label>
          <input
            //type={showPassword ? 'text' : 'password'}
            name='password'
            value={formData.name}
            placeholder="Entrez votre mot de passe"
            onChange={handleChange}
            required
          />
          <span
            className="toggle-password"
            //onClick={() => setShowPassword(!showPassword)}
            //title={showPassword ? 'Masquer' : 'Afficher'}
          >
            {/* {showPassword ? '🙈' : '👁️'} */}
          </span>
        </div>

        <button type="submit">S'inscrire</button>

        {/* {submitted && <p className="success-message">Inscription réussie !</p>} */}
      </form>
    </div>
  );
}

export default SignupForm;


