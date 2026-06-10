import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { shuffle } from 'fast-shuffle';

function App() {

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [options, setOptions] = useState([]);

  useEffect(() => {
    axios('https://the-trivia-api.com/v2/questions')
      .then(res => {
        console.log(res.data);
        setData(res.data);
      })
      .catch(err => {
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      })
  }, [])

  useEffect(() => {
    if (data.length > 0 && index < data.length) {
      setOptions(shuffle([...data[index].incorrectAnswers, data[index].correctAnswer]))
    }
  }, [data, index])

  function changeQuestion() {
    if(selectedAnswer === '') {
      return;
    }
    if (selectedAnswer === data[index].correctAnswer) {
      setScore(prev => prev + 10)

    }
    setSelectedAnswer('');
    if (index < data.length - 1) {
      setIndex(index + 1);
    } else {
      setIndex(index + 1);
    }
  }

  return (
    <div style={{
      margin: '0px',
      padding: '0px',
      boxSizing: 'border-box',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#F8F4FF',
    }}>
      {loading && <h1>Loading...</h1>}
      {error && <h1>Error Occured...</h1>}
      <h1 style={{
        color: '#8B5CF6',
        fontSize: '2.5rem',
        margin: '20px',
      }}>Quiz App</h1>
      {data.length > 0 && index > data.length - 1 &&
        <div style={{
          border: '1px solid #8B5CF6',
          width: '500px',
          textAlign: 'center',
          color: '#8B5CF6',
          borderRadius: '20px',
        }}>
          <h1>Result</h1>
          <h3>Total Question: {data.length}</h3>
          <h3>Your Score: {score}</h3>
        </div>
      }
      {
        data.length > 0 && index < data.length &&
        <div style={{
          border: "2px solid #8B5CF6",
          borderRadius: '15px',
          width: '60vw',
          padding: '20px',
          lineHeight: '40px',
          color: '#8B5CF6'
        }}>
          <h2 style={{ textAlign: 'center' }}>Q{index + 1}: {data[index].question.text}</h2>
          {options.map((item, i) => {
            return <div key={i}>
              <label style={{
                cursor: 'pointer',
                width: '100%',
                padding: '5px',
              }}>
                <input style={{
                  accentColor: '#8B5CF6',
                  border: '1px solid #8B5CF6',
                  marginRight: '5px',
                }} type="radio" name='question' value={item} id={i} checked={selectedAnswer === item} onChange={e => { setSelectedAnswer(e.target.value) }} />
                {item}
              </label>
            </div>
          })}
          <div style={{
            textAlign: 'right',
          }}>
            <button onClick={changeQuestion} style={{
              fontSize: '1.1rem',
              padding: '10px 20px',
              margin: '10px 0px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: '#8B5CF6',
              opacity: '0.7',
              color: 'white'
            }}>Next</button>
          </div>
        </div>
      }
    </div>
  )
}

export default App
// import React, { useEffect, useState } from 'react'
// import { shuffle } from 'fast-shuffle';

// const styles = {
//   root: {
//     margin: '0px',
//     padding: '0px',
//     boxSizing: 'border-box',
//     minHeight: '100vh',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     justifyContent: 'center',
//     background: 'linear-gradient(135deg, #1a0533 0%, #2d1060 40%, #4c1d95 70%, #6d28d9 100%)',
//     fontFamily: "'Segoe UI', system-ui, sans-serif",
//   },
//   loadingText: {
//     color: '#e9d5ff',
//     fontSize: '1.5rem',
//     letterSpacing: '0.05em',
//     animation: 'pulse 1.5s ease-in-out infinite',
//   },
//   errorText: {
//     color: '#fca5a5',
//     fontSize: '1.5rem',
//     background: 'rgba(239,68,68,0.15)',
//     padding: '12px 28px',
//     borderRadius: '12px',
//     border: '1px solid rgba(239,68,68,0.3)',
//   },
//   title: {
//     color: '#ffffff',
//     fontSize: '2.6rem',
//     fontWeight: '800',
//     margin: '0 0 28px 0',
//     letterSpacing: '-0.02em',
//     textShadow: '0 2px 20px rgba(167,139,250,0.5)',
//     background: 'linear-gradient(90deg, #e9d5ff, #a78bfa, #7c3aed)',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     backgroundClip: 'text',
//   },
//   resultCard: {
//     background: 'rgba(255,255,255,0.06)',
//     backdropFilter: 'blur(16px)',
//     border: '1px solid rgba(167,139,250,0.35)',
//     width: '420px',
//     textAlign: 'center',
//     borderRadius: '24px',
//     padding: '40px 32px',
//     boxShadow: '0 8px 40px rgba(109,40,217,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
//   },
//   resultHeading: {
//     color: '#e9d5ff',
//     fontSize: '1.8rem',
//     fontWeight: '700',
//     margin: '0 0 20px 0',
//   },
//   resultStat: {
//     color: '#c4b5fd',
//     fontSize: '1.1rem',
//     fontWeight: '500',
//     margin: '8px 0',
//   },
//   resultScore: {
//     display: 'inline-block',
//     marginTop: '16px',
//     fontSize: '2.8rem',
//     fontWeight: '900',
//     background: 'linear-gradient(90deg, #a78bfa, #7c3aed)',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     backgroundClip: 'text',
//   },
//   quizCard: {
//     background: 'rgba(255,255,255,0.07)',
//     backdropFilter: 'blur(20px)',
//     border: '1px solid rgba(167,139,250,0.3)',
//     borderRadius: '20px',
//     width: '60vw',
//     maxWidth: '680px',
//     minWidth: '320px',
//     padding: '32px 36px',
//     boxShadow: '0 16px 60px rgba(76,29,149,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
//   },
//   progressBar: {
//     height: '4px',
//     borderRadius: '2px',
//     background: 'rgba(255,255,255,0.1)',
//     marginBottom: '24px',
//     overflow: 'hidden',
//   },
//   questionText: {
//     color: '#f3f0ff',
//     fontSize: '1.15rem',
//     fontWeight: '600',
//     textAlign: 'center',
//     marginBottom: '24px',
//     lineHeight: '1.6',
//   },
//   questionLabel: {
//     color: '#a78bfa',
//     fontSize: '0.8rem',
//     fontWeight: '700',
//     textTransform: 'uppercase',
//     letterSpacing: '0.12em',
//     textAlign: 'center',
//     display: 'block',
//     marginBottom: '6px',
//   },
//   optionWrapper: {
//     marginBottom: '10px',
//   },
//   optionLabel: {
//     cursor: 'pointer',
//     width: '100%',
//     padding: '13px 18px',
//     borderRadius: '12px',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '12px',
//     background: 'rgba(255,255,255,0.05)',
//     border: '1px solid rgba(167,139,250,0.2)',
//     color: '#ddd6fe',
//     fontSize: '0.97rem',
//     fontWeight: '500',
//     transition: 'all 0.18s ease',
//     userSelect: 'none',
//   },
//   radioInput: {
//     accentColor: '#a78bfa',
//     width: '16px',
//     height: '16px',
//     flexShrink: 0,
//   },
//   buttonRow: {
//     textAlign: 'right',
//     marginTop: '20px',
//   },
//   nextButton: {
//     fontSize: '1rem',
//     fontWeight: '700',
//     padding: '11px 28px',
//     borderRadius: '10px',
//     border: 'none',
//     cursor: 'pointer',
//     background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
//     color: 'white',
//     letterSpacing: '0.03em',
//     boxShadow: '0 4px 20px rgba(124,58,237,0.5)',
//     transition: 'opacity 0.18s, transform 0.18s',
//   },
// };

// function App() {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const [data, setData] = useState([]);
//   const [index, setIndex] = useState(0);
//   const [selectedAnswer, setSelectedAnswer] = useState('');
//   const [score, setScore] = useState(0);
//   const [showScore, setShowScore] = useState(false);
//   const [options, setOptions] = useState([]);

//   useEffect(() => {
//     axios('https://the-trivia-api.com/v2/questions')
//       .then(res => {
//         console.log(res.data);
//         setData(res.data);
//       })
//       .catch(err => {
//         setError(err);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     if (data.length > 0 && index < data.length) {
//       setOptions(shuffle([...data[index].incorrectAnswers, data[index].correctAnswer]));
//     }
//   }, [data, index]);

//   function changeQuestion() {
//     if (selectedAnswer === '') return;
//     if (selectedAnswer === data[index].correctAnswer) {
//       setScore(prev => prev + 10);
//     }
//     setSelectedAnswer('');
//     if (index < data.length - 1) {
//       setIndex(index + 1);
//     } else {
//       setIndex(index + 1);
//     }
//   }

//   const progressPercent = data.length > 0 ? ((index) / data.length) * 100 : 0;

//   return (
//     <div style={styles.root}>
//       {loading && <h2 style={styles.loadingText}>Loading questions…</h2>}
//       {error && <h2 style={styles.errorText}>Something went wrong. Please refresh.</h2>}

//       <h1 style={styles.title}>Quiz App</h1>

//       {/* Result screen */}
//       {data.length > 0 && index > data.length - 1 && (
//         <div style={styles.resultCard}>
//           <h2 style={styles.resultHeading}>Quiz Complete 🎉</h2>
//           <p style={styles.resultStat}>Total Questions: <strong style={{ color: '#e9d5ff' }}>{data.length}</strong></p>
//           <p style={styles.resultStat}>Correct Answers: <strong style={{ color: '#e9d5ff' }}>{score / 10} / {data.length}</strong></p>
//           <div style={styles.resultScore}>{score} pts</div>
//         </div>
//       )}

//       {/* Quiz screen */}
//       {data.length > 0 && index < data.length && (
//         <div style={styles.quizCard}>
//           {/* Progress bar */}
//           <div style={styles.progressBar}>
//             <div style={{
//               height: '100%',
//               width: `${progressPercent}%`,
//               background: 'linear-gradient(90deg, #a78bfa, #7c3aed)',
//               borderRadius: '2px',
//               transition: 'width 0.4s ease',
//             }} />
//           </div>

//           <span style={styles.questionLabel}>Question {index + 1} of {data.length}</span>
//           <h2 style={styles.questionText}>{data[index].question.text}</h2>

//           {options.map((item, i) => (
//             <div key={i} style={styles.optionWrapper}>
//               <label style={{
//                 ...styles.optionLabel,
//                 ...(selectedAnswer === item ? {
//                   background: 'rgba(124,58,237,0.25)',
//                   border: '1px solid rgba(167,139,250,0.7)',
//                   color: '#f3f0ff',
//                 } : {}),
//               }}>
//                 <input
//                   style={styles.radioInput}
//                   type="radio"
//                   name="question"
//                   value={item}
//                   id={i}
//                   checked={selectedAnswer === item}
//                   onChange={e => setSelectedAnswer(e.target.value)}
//                 />
//                 {item}
//               </label>
//             </div>
//           ))}

//           <div style={styles.buttonRow}>
//             <button
//               onClick={changeQuestion}
//               style={{
//                 ...styles.nextButton,
//                 opacity: selectedAnswer === '' ? 0.45 : 1,
//                 cursor: selectedAnswer === '' ? 'not-allowed' : 'pointer',
//               }}
//             >
//               {index === data.length - 1 ? 'Finish' : 'Next →'}
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;














// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { shuffle } from 'fast-shuffle';

// function App() {

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const [data, setData] = useState([]);
//   const [index, setIndex] = useState(0);
//   const [selectedAnswer, setSelectedAnswer] = useState('');
//   const [score, setScore] = useState(0);
//   const [showScore, setShowScore] = useState(false);
//   const [options, setOptions] = useState([]);

//   useEffect(() => {
//     axios('https://the-trivia-api.com/v2/questions')
//       .then(res => {
//         console.log(res.data);
//         setData(res.data);
//       })
//       .catch(err => {
//         setError(err);
//       })
//       .finally(() => {
//         setLoading(false);
//       })
//   }, [])

//   useEffect(() => {
//     if (data.length > 0 && index < data.length) {
//       setOptions(shuffle([...data[index].incorrectAnswers, data[index].correctAnswer]))
//     }
//   }, [data, index])

//   function changeQuestion() {
//     if(selectedAnswer === '') {
//       return;
//     }
//     if (selectedAnswer === data[index].correctAnswer) {
//       setScore(prev => prev + 10)

//     }
//     setSelectedAnswer('');
//     if (index < data.length - 1) {
//       setIndex(index + 1);
//     } else {
//       setIndex(index + 1);
//     }
//   }

//   return (
//     <div style={{
//       margin: '0px',
//       padding: '0px',
//       boxSizing: 'border-box',
//       height: '100vh',
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       background: 'linear-gradient(135deg, #1a0533 0%, #2d1060 40%, #4c1d95 70%, #6d28d9 100%)',
//     }}>
//       {loading && <h1>Loading...</h1>}
//       {error && <h1>Error Occured...</h1>}
//       <h1 style={{
//         background: 'linear-gradient(90deg, #e9d5ff, #a78bfa, #7c3aed)',
//         WebkitBackgroundClip: 'text',
//         WebkitTextFillColor: 'transparent',
//         backgroundClip: 'text',
//         fontSize: '2.5rem',
//         margin: '20px',
//       }}>Quiz App</h1>
//       {data.length > 0 && index > data.length - 1 &&
//         <div style={{
//           background: 'rgba(255,255,255,0.07)',
//           backdropFilter: 'blur(16px)',
//           border: '1px solid rgba(167,139,250,0.4)',
//           width: '500px',
//           textAlign: 'center',
//           color: '#e9d5ff',
//           borderRadius: '20px',
//           padding: '20px',
//         }}>
//           <h1>Result</h1>
//           <h3>Total Question: {data.length}</h3>
//           <h3>Your Score: {score}</h3>
//         </div>
//       }
//       {
//         data.length > 0 && index < data.length &&
//         <div style={{
//           background: 'rgba(255,255,255,0.07)',
//           backdropFilter: 'blur(16px)',
//           border: '1px solid rgba(167,139,250,0.4)',
//           borderRadius: '15px',
//           width: '60vw',
//           padding: '20px',
//           lineHeight: '40px',
//           color: '#e9d5ff',
//         }}>
//           <h2 style={{ textAlign: 'center' }}>Q{index + 1}: {data[index].question.text}</h2>
//           {options.map((item, i) => {
//             return <div key={i}>
//               <label style={{
//                 cursor: 'pointer',
//                 width: '100%',
//                 padding: '5px',
//               }}>
//                 <input style={{
//                   accentColor: '#a78bfa',
//                   border: '1px solid rgba(167,139,250,0.4)',
//                   marginRight: '5px',
//                 }} type="radio" name='question' value={item} id={i} checked={selectedAnswer === item} onChange={e => { setSelectedAnswer(e.target.value) }} />
//                 {item}
//               </label>
//             </div>
//           })}
//           <div style={{
//             textAlign: 'right',
//           }}>
//             <button onClick={changeQuestion} style={{
//               fontSize: '1.1rem',
//               padding: '10px 20px',
//               margin: '10px 0px',
//               borderRadius: '8px',
//               border: 'none',
//               cursor: 'pointer',
//               background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
//               opacity: '0.9',
//               color: 'white',
//               boxShadow: '0 4px 15px rgba(124,58,237,0.4)',
//             }}>Next</button>
//           </div>
//         </div>
//       }
//     </div>
//   )
// }

// export default App