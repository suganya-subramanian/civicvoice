import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [language, setLanguage] = useState('en');
  const [complaint, setComplaint] = useState('');
  const [location, setLocation] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const recognitionRef = useRef(null);

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      recognitionRef.current = null;
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = language === 'ta' ? 'ta-IN' : 'en-IN';

    recognition.onstart = () => {
      setIsListening(true);
      setMessage('Listening... Speak your complaint.');
    };

    recognition.onresult = (event) => {
      let transcript = '';

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      setComplaint(transcript);
      setResult(null);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      setMessage(`Speech recognition error: ${event.error}`);
    };

    recognition.onend = () => {
      setIsListening(false);
      setMessage('Voice input completed. You can edit your complaint.');
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, [language]);

  // Handle microphone button
  const handleMicClick = () => {
    if (!recognitionRef.current) {
      setMessage('Speech recognition is unavailable. Please try Chrome.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      return;
    }

    setComplaint('');
    setResult(null);
    setMessage('');

    try {
      recognitionRef.current.start();
    } catch {
      setMessage('Unable to start microphone. Please try again.');
    }
  };

  // Send complaint to FastAPI backend
  const handleSubmit = async () => {
    if (!complaint.trim()) {
      setMessage('Please speak or type your complaint first.');
      return;
    }

    if (!location.trim()) {
      setMessage('Please enter your city or location.');
      return;
    }

    setLoading(true);
    setResult(null);
    setMessage('');

    try {
      const response = await fetch('http://localhost:8000/classify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          complaint: complaint.trim(),
          language: language,
          location: location.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      setResult(data);
      setMessage('Complaint classified successfully.');

    } catch (error) {
      console.error('Complaint classification error:', error);

      setMessage(
        'Unable to connect to CivicVoice. Please check whether the backend is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span className="logo-icon">CV</span>
          <span>CivicVoice</span>
        </div>

        <select
          className="language-select"
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value);
            setMessage('');
            setResult(null);
          }}
        >
          <option value="en">English</option>
          <option value="ta">தமிழ்</option>
        </select>
      </header>

      <main className="hero">
        <div className="badge">AI-Powered Civic Assistance</div>

        <h1>
          Your Voice. The Right Department.
          <span> A Better Community.</span>
        </h1>

        <p className="subtitle">
          Report civic issues easily. Speak or type your problem,
          and CivicVoice will help you find the right government department.
        </p>

        <section className="complaint-card">
          <h2>What's happening in your area?</h2>

          <p className="card-description">
            Describe your civic issue using your voice or by typing.
          </p>

          <button
            className={`mic-button ${isListening ? 'listening' : ''}`}
            type="button"
            onClick={handleMicClick}
            aria-label={isListening ? 'Stop recording' : 'Start recording'}
          >
            <span className="mic-icon">
              {isListening ? '⏹' : '🎙'}
            </span>
          </button>

          <p className="mic-text">
            {isListening
              ? 'Listening... Click to stop'
              : 'Tap to speak your complaint'}
          </p>

          {message && (
            <p className="speech-message" role="status">
              {message}
            </p>
          )}

          <div className="divider">
            <span>OR TYPE YOUR COMPLAINT</span>
          </div>

          <textarea
            placeholder={
              language === 'ta'
                ? 'உதாரணம்: எங்கள் தெருவில் தெருவிளக்கு வேலை செய்யவில்லை...'
                : 'Example: The streetlight near my house is not working...'
            }
            rows="4"
            value={complaint}
            onChange={(e) => {
              setComplaint(e.target.value);
              setResult(null);
            }}
          />

          <label htmlFor="location">Your Location</label>

          <input
            id="location"
            type="text"
            placeholder="Enter your city, district or area"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setResult(null);
            }}
          />

          <button
            className="submit-button"
            type="button"
            onClick={handleSubmit}
            disabled={loading || isListening}
          >
            {loading ? 'Finding Department...' : 'Find My Department →'}
          </button>

          {result && (
            <div className="result-card">
              <h3>Complaint Analysis</h3>

              <p>
                <strong>Complaint:</strong> {result.original_complaint}
              </p>

              <p>
                <strong>Category:</strong> {result.category}
              </p>

              <p>
                <strong>Department:</strong> {result.department}
              </p>

              <p>
                <strong>Location:</strong> {result.location || 'Not provided'}
              </p>

              <p>
                <strong>State:</strong> {result.state || 'Not identified'}
              </p>

              <p>
                <strong>Local Authority:</strong>{' '}
                {result.local_authority || 'Not identified'}
              </p>

              {result.authority_note && (
                <div className="authority-note">
                  <strong>Location Guidance</strong>
                  <p>{result.authority_note}</p>
                </div>
              )}

              {result.official_portals?.length > 0 && (
                <div className="portal-section">
                  <h3>Official Complaint Channels</h3>

                  <p>
                    You can visit the following government complaint
                    channels for further assistance.
                  </p>

                  {result.official_portals.map((portal, index) => (
                    <a
                      key={index}
                      className="portal-button"
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {portal.name} ↗
                    </a>
                  ))}
                </div>
              )}

              <p className="result-message">
                {result.message}
              </p>

              <p className="disclaimer">
                CivicVoice provides complaint guidance. Your complaint
                has not been submitted to the government.
                Please verify the responsible local authority before
                submitting your complaint.
              </p>
            </div>
          )}
        </section>

        <p className="footer-note">
          Making civic services easier and more accessible for everyone.
        </p>
      </main>
    </div>
  );
}

export default App;
