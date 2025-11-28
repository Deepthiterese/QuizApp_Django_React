import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert } from 'react-bootstrap';

const QuizComponent = () => {
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false); // State to track quiz submission
  const { slug } = useParams();
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes (600 seconds)

  useEffect(() => {
    const fetchQuizQuestions = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/quiz-questions/${slug}/`);
        if (!response.ok) {
          throw new Error('Failed to fetch quiz questions');
        }
        const data = await response.json();
        console.log('Fetched quiz questions:', data);
        setQuizQuestions(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching quiz questions:', error);
        setLoading(false);
      }
    };

    fetchQuizQuestions();
  }, [slug]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTimeLeft) => {
        if (prevTimeLeft === 0 || quizSubmitted) {
          clearInterval(timer);
          if (!quizSubmitted) {
            handleSubmit(); // Automatically submit quiz when time runs out
          }
        }
        return prevTimeLeft - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizSubmitted]);

  const handleChoiceChange = (questionId, choiceId) => {
    setSelectedAnswers((prevState) => ({
      ...prevState,
      [questionId]: choiceId,
    }));
  };

  const handleSubmit = () => {
    setQuizSubmitted(true); // Set quizSubmitted to true when the user submits
    // Calculate total marks based on correct and wrong answers
    let totalMarks = 0;
    quizQuestions.forEach((question) => {
      const selectedChoiceId = selectedAnswers[question.id];
      if (selectedChoiceId) {
        const selectedChoice = question.choices.find((choice) => choice.id === selectedChoiceId);
        if (selectedChoice && selectedChoice.is_correct === 'yes') {
          totalMarks += 1;
        }
      }
    });
    setResult(totalMarks);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };
  const handleExit = () => {
    
    window.location.href = '/'; 
  }
  return (
    <div >
      <h2 className="row justify-content-center align-items-center ">Quiz Questions</h2><br/>
      <h3 className="row justify-content-center align-items-center ">Course Name:{slug}</h3>
      
      <div className='ms-5 row justify-content-center align-items-center fs-3'>Time Left: {formatTime(timeLeft)}</div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ol className="quiz-questions-section bg-blue shadow-lg fs-4" >
          {quizQuestions.map((question) => (
            <li key={question.id} >
              <h4>{question.question_text}</h4>
              <ul>
                {question.choices.map((choice) => (
                  <ul key={choice.id}>
                    <input
                      type="radio"
                      id={choice.id}
                      name={`question_${question.id}`}
                      value={choice.id}
                      onChange={() => handleChoiceChange(question.id, choice.id)}
                      disabled={quizSubmitted} // Disable input after submission
                    />
                    <label htmlFor={choice.id}>{choice.choice_text}</label>
                  </ul>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
      <div className=' d-flex justify-content-center'>
    
      <a href='#result' onClick={handleSubmit} disabled={result !== null || quizSubmitted} type="submit" className="fs-5 d-flex justify-content-center btn btn-primary ">Submit</a>
  </div>
  <div>
  {result !== null && (
    <div className='mt-5' id="result">
      <h2 className=' d-flex justify-content-center ft-4 mt-5'>Total Marks: {result}</h2>
      <h4 className='mt-5'>
        Congratulations on completing the quiz! You scored {result} marks.
      </h4>
      
      <div className="d-flex justify-content-between mt-5">
      <div>
        <button className="btn btn-primary fs-5 ms-5" onClick={handleExit}>
          Exit
        </button>
      </div>
      <div>
        <button className="btn btn-primary fs-5 me-5">Attend more quizzes</button>
      </div>
    </div>
    
    

</div>
  
  
  
    )}
</div>


    </div>
  );
};

export default QuizComponent;
