import axios from 'axios';
import {myKeyApi} from './key.js'

const OPENAI_API_KEY = myKeyApi;

export const getChatGPTResponse = async (messages) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4', // ou 'gpt-3.5-turbo'
        messages: messages,
        temperature: 0.7,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Erreur API ChatGPT :', error);
    return "Une erreur est survenue.";
  }
};
