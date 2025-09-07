// import React, { useState } from 'react';
// import axios from 'axios';

// function App() {
//   const [text, setText] = useState('');
//   const [result, setResult] = useState(null);

//   const analyzeSentiment = async () => {
//     try {
//       const response = await axios.post('http://localhost:5000/analyze', { text });
//       setResult(response.data);
//     } catch (error) {
//       console.error('Error analyzing sentiment:', error);
//     }
//   };

//   return (
//     <div className="App">
//       <h1>Sentiment Analyzer</h1>
//       <textarea
//         rows="4"
//         cols="50"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Enter text to analyze"
//       />
//       <br />
//       <button onClick={analyzeSentiment}>Analyze Sentiment</button>
//       {result && (
//         <div>
//           <h2>Sentiment Analysis Result</h2>
//           <p>Positive: {result.pos}</p>
//           <p>Neutral: {result.neu}</p>
//           <p>Negative: {result.neg}</p>
//           <p>Compound: {result.compound}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const analyzeEmotion = async () => {
    try {
      setError('');
      const response = await axios.post('http://localhost:5000/analyze', { text });
      setResult(response.data);
    } catch (err) {
      setError('Failed to analyze emotion. Make sure the backend is running.');
      console.error('Error:', err);
    }
  };

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Emotion Analyzer</h1>
      <textarea
        rows="4"
        cols="50"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to analyze"
      />
      <br />
      <button onClick={analyzeEmotion} style={{ marginTop: '10px' }}>Analyze Emotion</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div style={{ marginTop: '20px' }}>
          <h2>Detected Emotion</h2>
          <p><strong>{result.emotion}</strong> (Confidence: {Math.round(result.confidence * 100)}%)</p>

          <h3>All Emotions (Confidence Scores)</h3>
          <ul>
            {result.all_emotions.map((item, index) => (
              <li key={index}>
                {item.label}: {(item.score * 100).toFixed(2)}%
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
