
import { useState } from "react";
import "./App.css";

const modules = [
  {
    number: "01",
    icon: "🚦",
    title: "Traffic Rules",
    description: "Understand essential road rules and safe driving practices.",
    lessons: "12 lessons",
    color: "blue",
  },
  {
    number: "02",
    icon: "🛑",
    title: "Road Signs",
    description: "Learn to identify and understand important traffic signs.",
    lessons: "35 signs",
    color: "orange",
  },
  {
    number: "03",
    icon: "📝",
    title: "Mock Tests",
    description: "Test your knowledge with driving licence practice questions.",
    lessons: "5 test sets",
    color: "purple",
  },
  {
    number: "04",
    icon: "🤖",
    title: "AI Road Tutor",
    description: "Get help understanding traffic rules through an AI assistant.",
    lessons: "AI learning",
    color: "green",
  },
];

const signs = [
  { symbol: "🛑", name: "Stop", type: "Mandatory" },
  { symbol: "⚠️", name: "Warning", type: "Caution" },
  { symbol: "🚫", name: "No Entry", type: "Mandatory" },
  { symbol: "🚸", name: "School Ahead", type: "Warning" },
];

const questions = [
  {
    question: "What does a red octagonal road sign generally indicate?",
    options: ["Give way", "Stop", "No parking", "Speed limit"],
    answer: "Stop",
    explanation: "A red octagonal sign indicates that the driver must stop.",
  },
  {
    question: "What should you do when approaching a pedestrian crossing?",
    options: [
      "Increase speed",
      "Sound the horn continuously",
      "Slow down and give way to pedestrians",
      "Ignore the crossing",
    ],
    answer: "Slow down and give way to pedestrians",
    explanation:
      "Drivers should slow down and allow pedestrians to cross safely.",
  },
  {
    question: "What does a triangular warning sign usually communicate?",
    options: [
      "A potential hazard ahead",
      "A compulsory instruction",
      "A parking area",
      "A fuel station",
    ],
    answer: "A potential hazard ahead",
    explanation:
      "Triangular warning signs alert road users to potential hazards.",
  },
];

function App() {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const currentQuestion = questions[activeQuestion];

  const startQuiz = () => {
    setActiveQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
    setQuizStarted(true);
    document.getElementById("quick-test")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const submitAnswer = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQuestion.answer;
    const updatedScore = score + (isCorrect ? 1 : 0);

    setScore(updatedScore);

    if (activeQuestion === questions.length - 1) {
      setShowResult(true);
    } else {
      setActiveQuestion((previous) => previous + 1);
      setSelectedAnswer("");
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setActiveQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">R</span>
          <span>ROAD<span className="brand-highlight">WISE</span></span>
        </a>

        <nav className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#learning">Learn</a>
          <a href="#signs">Road Signs</a>
          <a href="#quick-test">Practice Test</a>
        </nav>

        <a className="nav-cta" href="#learning">Start Learning <span>→</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              SMART ROAD SAFETY LEARNING
            </div>

            <h1>
              Learn the rules.
              <br />
              <span>Own the road.</span>
            </h1>

            <p className="hero-description">
              Build your road safety knowledge, recognise traffic signs,
              and prepare for your driving licence with an intelligent
              learning experience.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#learning">
                Explore Learning <span>→</span>
              </a>
              <button className="secondary-button" onClick={startQuiz}>
                Take a Quick Test
              </button>
            </div>

            <div className="hero-note">
              <span>✓</span> Learn at your own pace
              <span>✓</span> Practice with confidence
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="road-card">
              <div className="road-card-top">
                <span>ROAD SAFETY</span>
                <span className="road-card-dot">●</span>
              </div>
              <div className="road-illustration">
                <div className="road-line"></div>
                <div className="traffic-light">
                  <span className="light red"></span>
                  <span className="light yellow"></span>
                  <span className="light green"></span>
                </div>
                <div className="stop-sign">STOP</div>
              </div>
              <div className="road-card-bottom">
                <div>
                  <strong>Knowledge is protection.</strong>
                  <span>Make every journey safer.</span>
                </div>
                <span className="shield-icon">✓</span>
              </div>
            </div>
            <div className="floating-label label-one">🚦 Learn signs</div>
            <div className="floating-label label-two">🛡️ Drive safely</div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stat-item">
            <span className="stat-icon">📚</span>
            <div><strong>12+</strong><span>Learning lessons</span></div>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🚧</span>
            <div><strong>35+</strong><span>Road signs to explore</span></div>
          </div>
          <div className="stat-item">
            <span className="stat-icon">📝</span>
            <div><strong>5</strong><span>Practice test sets</span></div>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🤖</span>
            <div><strong>AI</strong><span>Assisted learning</span></div>
          </div>
        </section>

        <section className="learning-section section-container" id="learning">
          <div className="section-heading">
            <div>
              <span className="section-label">YOUR LEARNING JOURNEY</span>
              <h2>Explore learning modules</h2>
              <p>Everything you need to become a more informed road user.</p>
            </div>
            <span className="section-count">04 MODULES</span>
          </div>

          <div className="module-grid">
            {modules.map((module) => (
              <article className="module-card" key={module.number}>
                <div className="module-card-top">
                  <span className={`module-icon ${module.color}`}>
                    {module.icon}
                  </span>
                  <span className="module-number">{module.number}</span>
                </div>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <div className="module-card-bottom">
                  <span>{module.lessons}</span>
                  <a href={module.title === "Road Signs" ? "#signs" : module.title === "Mock Tests" ? "#quick-test" : "#learning"}>
                    Explore <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="sign-section section-container" id="signs">
          <div className="section-heading">
            <div>
              <span className="section-label">VISUAL LEARNING</span>
              <h2>Know your road signs</h2>
              <p>Recognising signs is an important part of road safety.</p>
            </div>
            <span className="section-count">SIGN PREVIEW</span>
          </div>

          <div className="sign-grid">
            {signs.map((sign) => (
              <article className="sign-card" key={sign.name}>
                <div className="sign-symbol">{sign.symbol}</div>
                <h3>{sign.name}</h3>
                <span>{sign.type}</span>
              </article>
            ))}
          </div>
          <p className="sign-disclaimer">
            Illustrative previews only. Official sign artwork and classifications
            will be added from verified road-safety references.
          </p>
        </section>

        <section className="quiz-section section-container" id="quick-test">
          <div className="quiz-panel">
            <div className="quiz-intro">
              <span className="section-label">TEST YOUR KNOWLEDGE</span>
              <h2>Ready for a quick challenge?</h2>
              <p>
                Answer three sample road-safety questions and check
                your understanding.
              </p>
              {!quizStarted && (
                <button className="primary-button" onClick={startQuiz}>
                  Start Quick Test <span>→</span>
                </button>
              )}
            </div>

            <div className="quiz-content">
              {!quizStarted ? (
                <div className="quiz-placeholder">
                  <span>📝</span>
                  <strong>3 questions</strong>
                  <p>A short knowledge check to get started.</p>
                </div>
              ) : showResult ? (
                <div className="quiz-result">
                  <span className="result-icon">🏆</span>
                  <h3>Test completed!</h3>
                  <p>
                    You scored <strong>{score} / {questions.length}</strong>.
                  </p>
                  <button className="primary-button" onClick={resetQuiz}>
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="question-box">
                  <div className="question-progress">
                    <span>QUESTION {activeQuestion + 1} OF {questions.length}</span>
                    <span>{Math.round(((activeQuestion + 1) / questions.length) * 100)}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${((activeQuestion + 1) / questions.length) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <h3>{currentQuestion.question}</h3>
                  <div className="answer-list">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        className={`answer-option ${selectedAnswer === option ? "selected" : ""}`}
                        key={option}
                        onClick={() => setSelectedAnswer(option)}
                      >
                        <span className="option-letter">
                          {String.fromCharCode(65 + index)}
                        </span>
                        {option}
                      </button>
                    ))}
                  </div>
                  <button
                    className="primary-button submit-answer"
                    onClick={submitAnswer}
                    disabled={!selectedAnswer}
                  >
                    {activeQuestion === questions.length - 1
                      ? "Finish Test"
                      : "Next Question"}
                    <span>→</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">R</span>
          <span>ROAD<span className="brand-highlight">WISE</span></span>
        </a>
        <p>Building awareness. Encouraging safer roads.</p>
        <span className="footer-copy">© 2026 ROADWISE · Project Prototype</span>
      </footer>
    </div>
  );
}

export default App;
