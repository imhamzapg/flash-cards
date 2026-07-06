import { useState } from 'react'
import Command from './components/Comand/Command'
import ProgressBar from './components/ProgressBar/ProgressBar'
import Questions from './components/Questions/Questions'
import './App.css'

function App() {
  const [currentCard, setCurrentCard] = useState(0)

  const question = questions.filter((q) => q.id === currentCard + 1)[0]
  const questions = [
    {
      id: 1,
      question: "What is the capital of France?",
      answer: "Paris"
    },
    {
      id: 2,
      question: "What is the largest planet in our solar system?",
      answer: "Jupiter"
    },
    {
      id: 3,
      question: "What is the smallest country in the world?",
      answer: "Vatican City"
    },
    {
      id: 4,
      question: "What is the currency of Japan?",
      answer: "Yen"
    },
    {
      id: 5,
      question: "What is the highest mountain in the world?",
      answer: "Mount Everest"
    }
  ]

  return (
    <>
      <div className="app-container">
        <h1>Flashcards</h1>
        <ProgressBar />
        <Questions question={question} questions={questions} currentCard={currentCard} />
        <Command currentCard={currentCard} setCurrentCard={setCurrentCard} />
      </div>
    </>
  )
}

export default App
