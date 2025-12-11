'use client'

import { useState } from 'react'

type GameType = 'menu' | 'memory' | 'math' | 'word' | 'sequence'
type Difficulty = 'basic' | 'medium' | 'advanced'

export default function Home() {
  const [currentGame, setCurrentGame] = useState<GameType>('menu')
  const [difficulty, setDifficulty] = useState<Difficulty>('basic')

  return (
    <div className="container">
      <div className="header">
        <h1>🧠 Brain Boost Games</h1>
        <p>Train your brain with fun challenges!</p>
      </div>

      {currentGame === 'menu' && <GameMenu onSelectGame={setCurrentGame} />}
      {currentGame === 'memory' && (
        <MemoryGame
          difficulty={difficulty}
          onBack={() => setCurrentGame('menu')}
          onDifficultyChange={setDifficulty}
        />
      )}
      {currentGame === 'math' && (
        <MathGame
          difficulty={difficulty}
          onBack={() => setCurrentGame('menu')}
          onDifficultyChange={setDifficulty}
        />
      )}
      {currentGame === 'word' && (
        <WordMemoryGame
          difficulty={difficulty}
          onBack={() => setCurrentGame('menu')}
          onDifficultyChange={setDifficulty}
        />
      )}
      {currentGame === 'sequence' && (
        <SequenceGame
          difficulty={difficulty}
          onBack={() => setCurrentGame('menu')}
          onDifficultyChange={setDifficulty}
        />
      )}
    </div>
  )
}

function GameMenu({ onSelectGame }: { onSelectGame: (game: GameType) => void }) {
  const games = [
    {
      id: 'memory' as GameType,
      title: '🎴 Memory Match',
      description: 'Match pairs of cards to test your memory. Find all pairs before time runs out!',
      skills: ['Visual Memory', 'Concentration', 'Pattern Recognition']
    },
    {
      id: 'math' as GameType,
      title: '🔢 Speed Math',
      description: 'Solve math problems as fast as you can! Improve mental calculation skills.',
      skills: ['Mental Arithmetic', 'Quick Thinking', 'Problem Solving']
    },
    {
      id: 'word' as GameType,
      title: '📝 Word Memory',
      description: 'Remember words shown briefly and recall them. Boost your verbal memory!',
      skills: ['Verbal Memory', 'Recall', 'Focus']
    },
    {
      id: 'sequence' as GameType,
      title: '🔄 Sequence Master',
      description: 'Remember and repeat number sequences. Challenge your working memory!',
      skills: ['Working Memory', 'Sequential Thinking', 'Attention']
    }
  ]

  return (
    <div className="game-grid">
      {games.map((game) => (
        <div key={game.id} className="game-card" onClick={() => onSelectGame(game.id)}>
          <h2>{game.title}</h2>
          <p>{game.description}</p>
          <div className="difficulty-badges">
            <span className="badge badge-basic">Basic</span>
            <span className="badge badge-medium">Medium</span>
            <span className="badge badge-advanced">Advanced</span>
          </div>
          <div style={{ marginTop: '15px', fontSize: '0.9em', color: '#888' }}>
            <strong>Skills:</strong> {game.skills.join(', ')}
          </div>
          <button className="btn" style={{ marginTop: '20px' }}>Play Now</button>
        </div>
      ))}
    </div>
  )
}

function MemoryGame({
  difficulty,
  onBack,
  onDifficultyChange
}: {
  difficulty: Difficulty
  onBack: () => void
  onDifficultyChange: (d: Difficulty) => void
}) {
  const gridSizes = { basic: 4, medium: 6, advanced: 8 }
  const gridSize = gridSizes[difficulty]

  const emojis = ['🎨', '🎭', '🎪', '🎯', '🎸', '🎺', '🎹', '🎬', '🎮', '🎲', '🎰', '🎳', '🏀', '⚽', '🏈', '⚾', '🎾', '🏐', '🏓', '🏸', '🥊', '🥋', '🎣', '🎿', '🛹', '🎱', '🏆', '🥇', '🥈', '🥉']

  const [cards, setCards] = useState<Array<{ id: number; emoji: string; flipped: boolean; matched: boolean }>>([])
  const [flippedIndices, setFlippedIndices] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(120)
  const [gameOver, setGameOver] = useState(false)

  const initGame = () => {
    const pairCount = gridSize
    const selectedEmojis = emojis.slice(0, pairCount)
    const pairs = [...selectedEmojis, ...selectedEmojis]
    const shuffled = pairs.sort(() => Math.random() - 0.5)

    setCards(shuffled.map((emoji, id) => ({ id, emoji, flipped: false, matched: false })))
    setFlippedIndices([])
    setMoves(0)
    setMatches(0)
    setGameStarted(true)
    setTimeLeft(difficulty === 'basic' ? 120 : difficulty === 'medium' ? 90 : 60)
    setGameOver(false)

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          setGameOver(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched || gameOver) return

    const newCards = [...cards]
    newCards[index].flipped = true
    setCards(newCards)

    const newFlipped = [...flippedIndices, index]
    setFlippedIndices(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(moves + 1)

      if (cards[newFlipped[0]].emoji === cards[newFlipped[1]].emoji) {
        setTimeout(() => {
          const matchedCards = [...cards]
          matchedCards[newFlipped[0]].matched = true
          matchedCards[newFlipped[1]].matched = true
          setCards(matchedCards)
          setMatches(matches + 1)
          setFlippedIndices([])

          if (matches + 1 === gridSize) {
            setGameOver(true)
          }
        }, 500)
      } else {
        setTimeout(() => {
          const resetCards = [...cards]
          resetCards[newFlipped[0]].flipped = false
          resetCards[newFlipped[1]].flipped = false
          setCards(resetCards)
          setFlippedIndices([])
        }, 1000)
      }
    }
  }

  if (!gameStarted) {
    return (
      <div className="game-area">
        <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '30px' }}>🎴 Memory Match</h2>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Select Difficulty:</h3>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className={`btn ${difficulty === 'basic' ? '' : 'badge-basic'}`}
              onClick={() => onDifficultyChange('basic')}
              style={{ background: difficulty === 'basic' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#4ade80' }}
            >
              Basic (4 pairs, 2 min)
            </button>
            <button
              className={`btn ${difficulty === 'medium' ? '' : 'badge-medium'}`}
              onClick={() => onDifficultyChange('medium')}
              style={{ background: difficulty === 'medium' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#fbbf24' }}
            >
              Medium (6 pairs, 90 sec)
            </button>
            <button
              className={`btn ${difficulty === 'advanced' ? '' : 'badge-advanced'}`}
              onClick={() => onDifficultyChange('advanced')}
              style={{ background: difficulty === 'advanced' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ef4444' }}
            >
              Advanced (8 pairs, 60 sec)
            </button>
          </div>
        </div>

        <div className="controls">
          <button className="btn" onClick={initGame}>Start Game</button>
          <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
        </div>
      </div>
    )
  }

  if (gameOver) {
    return (
      <div className="game-area">
        <div className="game-over">
          <h2>{matches === gridSize ? '🎉 Congratulations!' : '⏰ Time\'s Up!'}</h2>
          <p>Moves: {moves}</p>
          <p>Matches: {matches}/{gridSize}</p>
          <p>Efficiency: {gridSize > 0 && moves > 0 ? Math.round((gridSize / moves) * 100) : 0}%</p>
          <div className="controls">
            <button className="btn" onClick={initGame}>Play Again</button>
            <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="game-area">
      <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '20px' }}>🎴 Memory Match</h2>

      <div className="score-board">
        <div className="score-item">
          <strong>{moves}</strong>
          <span>Moves</span>
        </div>
        <div className="score-item">
          <strong>{matches}/{gridSize}</strong>
          <span>Matches</span>
        </div>
        <div className="score-item">
          <strong>{timeLeft}s</strong>
          <span>Time Left</span>
        </div>
      </div>

      <div
        className="memory-grid"
        style={{
          gridTemplateColumns: `repeat(${Math.ceil(Math.sqrt(gridSize * 2))}, 1fr)`,
          maxWidth: difficulty === 'advanced' ? '600px' : '500px'
        }}
      >
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`memory-card ${card.flipped || card.matched ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
            onClick={() => handleCardClick(index)}
          >
            {(card.flipped || card.matched) ? card.emoji : '❓'}
          </div>
        ))}
      </div>

      <div className="controls">
        <button className="btn back-btn" onClick={onBack}>Exit Game</button>
      </div>
    </div>
  )
}

function MathGame({
  difficulty,
  onBack,
  onDifficultyChange
}: {
  difficulty: Difficulty
  onBack: () => void
  onDifficultyChange: (d: Difficulty) => void
}) {
  const [score, setScore] = useState(0)
  const [question, setQuestion] = useState({ num1: 0, num2: 0, operator: '+', answer: 0 })
  const [options, setOptions] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(60)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [streak, setStreak] = useState(0)

  const generateQuestion = () => {
    let num1, num2, operator, answer

    if (difficulty === 'basic') {
      num1 = Math.floor(Math.random() * 10) + 1
      num2 = Math.floor(Math.random() * 10) + 1
      operator = Math.random() > 0.5 ? '+' : '-'
      if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1]
      answer = operator === '+' ? num1 + num2 : num1 - num2
    } else if (difficulty === 'medium') {
      num1 = Math.floor(Math.random() * 20) + 1
      num2 = Math.floor(Math.random() * 20) + 1
      const ops = ['+', '-', '*']
      operator = ops[Math.floor(Math.random() * ops.length)]
      if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1]
      if (operator === '*') num2 = Math.floor(Math.random() * 10) + 1
      answer = operator === '+' ? num1 + num2 : operator === '-' ? num1 - num2 : num1 * num2
    } else {
      num1 = Math.floor(Math.random() * 30) + 1
      num2 = Math.floor(Math.random() * 30) + 1
      const ops = ['+', '-', '*', '/']
      operator = ops[Math.floor(Math.random() * ops.length)]
      if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1]
      if (operator === '*') num2 = Math.floor(Math.random() * 12) + 1
      if (operator === '/') {
        num2 = Math.floor(Math.random() * 12) + 1
        num1 = num2 * (Math.floor(Math.random() * 12) + 1)
      }
      answer = operator === '+' ? num1 + num2 : operator === '-' ? num1 - num2 : operator === '*' ? num1 * num2 : Math.floor(num1 / num2)
    }

    const wrongAnswers = [
      answer + Math.floor(Math.random() * 5) + 1,
      answer - Math.floor(Math.random() * 5) - 1,
      answer + Math.floor(Math.random() * 10) + 5
    ]

    const allOptions = [answer, ...wrongAnswers].sort(() => Math.random() - 0.5)

    setQuestion({ num1, num2, operator, answer })
    setOptions(allOptions)
  }

  const startGame = () => {
    setScore(0)
    setStreak(0)
    setTimeLeft(difficulty === 'basic' ? 60 : difficulty === 'medium' ? 45 : 30)
    setGameStarted(true)
    setGameOver(false)
    setFeedback('')
    generateQuestion()

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          setGameOver(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleAnswer = (selected: number) => {
    if (selected === question.answer) {
      setScore(score + 10 + streak * 2)
      setStreak(streak + 1)
      setFeedback('✓ Correct!')
      setTimeout(() => {
        setFeedback('')
        generateQuestion()
      }, 500)
    } else {
      setStreak(0)
      setFeedback('✗ Wrong!')
      setTimeout(() => {
        setFeedback('')
        generateQuestion()
      }, 1000)
    }
  }

  if (!gameStarted) {
    return (
      <div className="game-area">
        <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '30px' }}>🔢 Speed Math</h2>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Select Difficulty:</h3>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn"
              onClick={() => onDifficultyChange('basic')}
              style={{ background: difficulty === 'basic' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#4ade80' }}
            >
              Basic (+, -, 60s)
            </button>
            <button
              className="btn"
              onClick={() => onDifficultyChange('medium')}
              style={{ background: difficulty === 'medium' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#fbbf24' }}
            >
              Medium (+, -, ×, 45s)
            </button>
            <button
              className="btn"
              onClick={() => onDifficultyChange('advanced')}
              style={{ background: difficulty === 'advanced' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ef4444' }}
            >
              Advanced (All ops, 30s)
            </button>
          </div>
        </div>

        <div className="controls">
          <button className="btn" onClick={startGame}>Start Game</button>
          <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
        </div>
      </div>
    )
  }

  if (gameOver) {
    return (
      <div className="game-area">
        <div className="game-over">
          <h2>🎉 Game Over!</h2>
          <p>Final Score: {score}</p>
          <p>Questions Answered: {Math.floor(score / 10)}</p>
          <div className="controls">
            <button className="btn" onClick={startGame}>Play Again</button>
            <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="game-area">
      <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '20px' }}>🔢 Speed Math</h2>

      <div className="score-board">
        <div className="score-item">
          <strong>{score}</strong>
          <span>Score</span>
        </div>
        <div className="score-item">
          <strong>{streak}</strong>
          <span>Streak</span>
        </div>
        <div className="score-item">
          <strong>{timeLeft}s</strong>
          <span>Time Left</span>
        </div>
      </div>

      <div className="math-problem">
        {question.num1} {question.operator} {question.num2} = ?
      </div>

      <div className={`feedback ${feedback.includes('✓') ? 'correct' : 'wrong'}`}>
        {feedback}
      </div>

      <div className="answer-options">
        {options.map((option, index) => (
          <button
            key={index}
            className="answer-btn"
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="controls">
        <button className="btn back-btn" onClick={onBack}>Exit Game</button>
      </div>
    </div>
  )
}

function WordMemoryGame({
  difficulty,
  onBack,
  onDifficultyChange
}: {
  difficulty: Difficulty
  onBack: () => void
  onDifficultyChange: (d: Difficulty) => void
}) {
  const wordLists = {
    basic: ['cat', 'dog', 'sun', 'car', 'tree', 'book', 'fish', 'bird', 'moon', 'star'],
    medium: ['elephant', 'guitar', 'mountain', 'ocean', 'rainbow', 'thunder', 'butterfly', 'dinosaur', 'waterfall', 'volcano'],
    advanced: ['curiosity', 'magnificent', 'astronaut', 'philosophy', 'mysterious', 'revolution', 'extraordinary', 'imagination', 'constellation', 'architecture']
  }

  const [words, setWords] = useState<string[]>([])
  const [currentWord, setCurrentWord] = useState('')
  const [phase, setPhase] = useState<'memorize' | 'recall' | 'result'>('memorize')
  const [userInput, setUserInput] = useState('')
  const [recalled, setRecalled] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [round, setRound] = useState(1)
  const [gameStarted, setGameStarted] = useState(false)
  const [displayTime, setDisplayTime] = useState(0)

  const startGame = () => {
    setScore(0)
    setRound(1)
    setGameStarted(true)
    startRound()
  }

  const startRound = () => {
    const wordCount = difficulty === 'basic' ? 3 : difficulty === 'medium' ? 5 : 7
    const selectedWords = [...wordLists[difficulty]]
      .sort(() => Math.random() - 0.5)
      .slice(0, wordCount)

    setWords(selectedWords)
    setRecalled([])
    setUserInput('')
    setPhase('memorize')

    let index = 0
    setCurrentWord(selectedWords[0])
    const displayDuration = difficulty === 'basic' ? 2000 : difficulty === 'medium' ? 1500 : 1000

    const interval = setInterval(() => {
      index++
      if (index < selectedWords.length) {
        setCurrentWord(selectedWords[index])
      } else {
        clearInterval(interval)
        setCurrentWord('')
        setPhase('recall')
      }
    }, displayDuration)
  }

  const handleSubmit = () => {
    if (!userInput.trim()) return

    const input = userInput.toLowerCase().trim()
    if (words.map(w => w.toLowerCase()).includes(input) && !recalled.includes(input)) {
      setRecalled([...recalled, input])
      setScore(score + 10)
    }
    setUserInput('')
  }

  const handleFinishRecall = () => {
    setPhase('result')
  }

  const nextRound = () => {
    setRound(round + 1)
    startRound()
  }

  if (!gameStarted) {
    return (
      <div className="game-area">
        <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '30px' }}>📝 Word Memory</h2>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Select Difficulty:</h3>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn"
              onClick={() => onDifficultyChange('basic')}
              style={{ background: difficulty === 'basic' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#4ade80' }}
            >
              Basic (3 words, 2s each)
            </button>
            <button
              className="btn"
              onClick={() => onDifficultyChange('medium')}
              style={{ background: difficulty === 'medium' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#fbbf24' }}
            >
              Medium (5 words, 1.5s each)
            </button>
            <button
              className="btn"
              onClick={() => onDifficultyChange('advanced')}
              style={{ background: difficulty === 'advanced' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ef4444' }}
            >
              Advanced (7 words, 1s each)
            </button>
          </div>
        </div>

        <div className="controls">
          <button className="btn" onClick={startGame}>Start Game</button>
          <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
        </div>
      </div>
    )
  }

  if (phase === 'memorize') {
    return (
      <div className="game-area">
        <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '20px' }}>📝 Word Memory - Round {round}</h2>

        <div className="score-board">
          <div className="score-item">
            <strong>{score}</strong>
            <span>Score</span>
          </div>
        </div>

        <div style={{ textAlign: 'center', fontSize: '1.5em', margin: '30px 0', color: '#888' }}>
          Memorize these words...
        </div>

        <div className="word-display">
          {currentWord}
        </div>
      </div>
    )
  }

  if (phase === 'recall') {
    return (
      <div className="game-area">
        <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '20px' }}>📝 Word Memory - Round {round}</h2>

        <div className="score-board">
          <div className="score-item">
            <strong>{score}</strong>
            <span>Score</span>
          </div>
          <div className="score-item">
            <strong>{recalled.length}/{words.length}</strong>
            <span>Recalled</span>
          </div>
        </div>

        <div style={{ textAlign: 'center', fontSize: '1.3em', margin: '30px 0', color: '#888' }}>
          Type the words you remember:
        </div>

        <input
          type="text"
          className="word-input"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="Type a word and press Enter"
        />

        <div style={{ textAlign: 'center', margin: '30px 0' }}>
          <h3 style={{ marginBottom: '15px' }}>Words Recalled:</h3>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {recalled.map((word, i) => (
              <span key={i} className="badge badge-basic" style={{ fontSize: '1em', padding: '10px 20px' }}>
                {word}
              </span>
            ))}
          </div>
        </div>

        <div className="controls">
          <button className="btn" onClick={handleSubmit}>Submit Word</button>
          <button className="btn" onClick={handleFinishRecall}>Finish Round</button>
          <button className="btn back-btn" onClick={onBack}>Exit Game</button>
        </div>
      </div>
    )
  }

  return (
    <div className="game-area">
      <div className="game-over">
        <h2>Round {round} Complete!</h2>
        <p>You recalled {recalled.length} out of {words.length} words</p>
        <p>Score: {score}</p>

        <div style={{ margin: '30px 0' }}>
          <h3 style={{ marginBottom: '15px' }}>The words were:</h3>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {words.map((word, i) => (
              <span
                key={i}
                className={`badge ${recalled.includes(word.toLowerCase()) ? 'badge-basic' : 'badge-advanced'}`}
                style={{ fontSize: '1em', padding: '10px 20px' }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        <div className="controls">
          <button className="btn" onClick={nextRound}>Next Round</button>
          <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
        </div>
      </div>
    </div>
  )
}

function SequenceGame({
  difficulty,
  onBack,
  onDifficultyChange
}: {
  difficulty: Difficulty
  onBack: () => void
  onDifficultyChange: (d: Difficulty) => void
}) {
  const [sequence, setSequence] = useState<number[]>([])
  const [userSequence, setUserSequence] = useState<number[]>([])
  const [phase, setPhase] = useState<'show' | 'input' | 'result'>('show')
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [feedback, setFeedback] = useState('')

  const startGame = () => {
    setLevel(1)
    setScore(0)
    setGameStarted(true)
    setFeedback('')
    startRound(1)
  }

  const startRound = (currentLevel: number) => {
    const length = difficulty === 'basic' ? currentLevel + 2 : difficulty === 'medium' ? currentLevel + 3 : currentLevel + 4
    const newSequence = Array.from({ length }, () => Math.floor(Math.random() * 9) + 1)

    setSequence(newSequence)
    setUserSequence([])
    setPhase('show')
    setFeedback('')

    setTimeout(() => {
      setPhase('input')
    }, length * (difficulty === 'basic' ? 1000 : difficulty === 'medium' ? 800 : 600))
  }

  const handleNumberClick = (num: number) => {
    if (phase !== 'input') return

    const newUserSequence = [...userSequence, num]
    setUserSequence(newUserSequence)

    if (newUserSequence.length === sequence.length) {
      const isCorrect = newUserSequence.every((n, i) => n === sequence[i])

      if (isCorrect) {
        setScore(score + level * 10)
        setFeedback('✓ Perfect!')
        setPhase('result')
        setTimeout(() => {
          setLevel(level + 1)
          startRound(level + 1)
        }, 1500)
      } else {
        setFeedback('✗ Wrong sequence! Game Over')
        setPhase('result')
      }
    }
  }

  const handleClear = () => {
    setUserSequence([])
  }

  if (!gameStarted) {
    return (
      <div className="game-area">
        <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '30px' }}>🔄 Sequence Master</h2>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Select Difficulty:</h3>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn"
              onClick={() => onDifficultyChange('basic')}
              style={{ background: difficulty === 'basic' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#4ade80' }}
            >
              Basic (slower, shorter)
            </button>
            <button
              className="btn"
              onClick={() => onDifficultyChange('medium')}
              style={{ background: difficulty === 'medium' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#fbbf24' }}
            >
              Medium (faster, longer)
            </button>
            <button
              className="btn"
              onClick={() => onDifficultyChange('advanced')}
              style={{ background: difficulty === 'advanced' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ef4444' }}
            >
              Advanced (fastest, longest)
            </button>
          </div>
        </div>

        <div className="controls">
          <button className="btn" onClick={startGame}>Start Game</button>
          <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
        </div>
      </div>
    )
  }

  if (feedback.includes('Game Over')) {
    return (
      <div className="game-area">
        <div className="game-over">
          <h2>🎮 Game Over!</h2>
          <p>Level Reached: {level}</p>
          <p>Final Score: {score}</p>
          <div className="controls">
            <button className="btn" onClick={startGame}>Play Again</button>
            <button className="btn back-btn" onClick={onBack}>Back to Menu</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="game-area">
      <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '20px' }}>🔄 Sequence Master</h2>

      <div className="score-board">
        <div className="score-item">
          <strong>{level}</strong>
          <span>Level</span>
        </div>
        <div className="score-item">
          <strong>{score}</strong>
          <span>Score</span>
        </div>
        <div className="score-item">
          <strong>{sequence.length}</strong>
          <span>Length</span>
        </div>
      </div>

      {phase === 'show' && (
        <div style={{ textAlign: 'center', fontSize: '1.3em', margin: '20px 0', color: '#888' }}>
          Memorize this sequence...
        </div>
      )}

      {phase === 'input' && (
        <div style={{ textAlign: 'center', fontSize: '1.3em', margin: '20px 0', color: '#888' }}>
          Now repeat the sequence!
        </div>
      )}

      <div className="sequence-display">
        {phase === 'show' && sequence.map((num, i) => (
          <div key={i} className="sequence-item" style={{ animationDelay: `${i * 0.1}s` }}>
            {num}
          </div>
        ))}
        {phase === 'input' && userSequence.map((num, i) => (
          <div key={i} className="sequence-item">
            {num}
          </div>
        ))}
      </div>

      <div className={`feedback ${feedback.includes('✓') ? 'correct' : 'wrong'}`}>
        {feedback}
      </div>

      {phase === 'input' && (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '15px',
            maxWidth: '300px',
            margin: '30px auto'
          }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button
                key={num}
                className="answer-btn"
                onClick={() => handleNumberClick(num)}
                style={{ padding: '20px', fontSize: '1.5em' }}
              >
                {num}
              </button>
            ))}
          </div>

          <div className="controls">
            <button className="btn back-btn" onClick={handleClear}>Clear</button>
            <button className="btn back-btn" onClick={onBack}>Exit Game</button>
          </div>
        </>
      )}
    </div>
  )
}
