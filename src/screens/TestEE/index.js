// import React from 'react';
// import './index.css';


// export default function TestEE() {
//     return(
//         <>
//             <div className="contain">
            
//                 <h1>Entraînement en Expression Écrite - Test 01</h1>

//                 <h2 id="timer">Temps restant : 60:00 min</h2>

            
//                 <div className="task">
//                     <div className="task-top">
//                         <h2>Tâche 1</h2>
//                         <p>3 points</p>
//                     </div>
//                     <div className="subject">
//                         <p>Décrivez un événement important dans votre vie.</p>
//                         <p>Consigne : 40 mots minimum et 60 mots maximum.</p>
//                     </div>
//                     <textarea id="" spellcheck="false" rows="10" placeholder="Écrivez votre réponse ici..."></textarea>
//                 </div>

//                 <div className="task">
//                     <div className="task-top">
//                         <h2>Tâche 2</h2>
//                         <p>7 points</p>
//                     </div>
//                     <div className="subject">
//                         <p>Expliquez pourquoi il est important d'apprendre une langue étrangère.</p>
//                         <p>Consigne : 60 mots minimum et 120 mots maximum.</p>
//                     </div>
//                     <textarea id="" spellcheck="false" rows="10" placeholder="Écrivez votre réponse ici..."></textarea>
//                 </div>

//                 <div className="task">
//                     <div className="task-top">
//                         <h2>Tâche 3</h2>
//                         <p>10 points</p>
//                     </div>
//                     <div className="subject">
//                         <p>Consigne : 120 mots minimum et 150 mots maximum.</p>
//                     </div>

//                     <h2 className="doc">Document 1</h2>
//                     <p className="subject">La question des amitiés au travail suscite un débat qui divise l'opinion publique aujourd’hui. Certaines personnes pensent que les relations amicales dans le cadre professionnel favorisent un environnement de travail agréable et propice au rendement de l'entreprise. Tandis que, d'autres pensent que trop d'affinité peut nuire au management de l'entreprise et engendrer la mise à l'écart de certains employés.</p>
//                     <h2 className="doc">Document 2</h2>
//                     <p className="subject">La question des amitiés au travail suscite un débat qui divise l'opinion publique aujourd’hui. Certaines personnes pensent que les relations amicales dans le cadre professionnel favorisent un environnement de travail agréable et propice au rendement de l'entreprise. Tandis que, d'autres pensent que trop d'affinité peut nuire au management de l'entreprise et engendrer la mise à l'écart de certains employés.</p>
//                     <p className="doc subject">Expliquez pourquoi il est important d'apprendre une langue étrangère.</p>

//                     <textarea id="" spellcheck="false" rows="10" placeholder="Écrivez votre réponse ici..."></textarea>
//                 </div>

//                 <button id="" onclick="submitTasks()">Soumettre</button>
//             </div>
//         </>
//     );
// }



import React, { useState } from 'react';
import { getChatGPTResponse } from '../../constants/chatgpt';

export default function TestEE() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    const reply = await getChatGPTResponse(newMessages);
    setMessages([...newMessages, { role: 'assistant', content: reply }]);
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>ChatGPT React</h1>
      <div style={{ marginBottom: '10px' }}>
        {messages.map((msg, i) => (
          <div key={i}>
            <strong>{msg.role}:</strong> {msg.content}
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
      />
      <button onClick={handleSend} disabled={loading}>
        Envoyer
      </button>
      {loading && <p>Chargement...</p>}
    </div>
  );
}

