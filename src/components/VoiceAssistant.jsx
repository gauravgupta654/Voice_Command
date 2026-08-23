import { useState, useEffect } from 'react';
import { FiMic, FiMicOff } from 'react-icons/fi';
import { useVoiceCommand } from '../hooks/useVoiceCommand';
import './VoiceAssistant.css';

export default function VoiceAssistant() {
    const { isListening, feedback, startListening, stopListening } = useVoiceCommand();
    const [showHint, setShowHint] = useState(false);

    // Show hint on every visit, auto-hide after 5 seconds
    useEffect(() => {
        const showTimer = setTimeout(() => setShowHint(true), 1500);
        const hideTimer = setTimeout(() => setShowHint(false), 6500); // 1.5s delay + 5s visible
        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    const handleMicClick = () => {
        if (showHint) {
            setShowHint(false);
        }
        isListening ? stopListening() : startListening();
    };

    return (
        <div className="voice-assistant">
            {showHint && !isListening && (
                <div className="voice-assistant__onboarding animate-fadeIn">
                    Try Voice Commands! ✨
                    <div className="voice-assistant__onboarding-arrow"></div>
                </div>
            )}

            {feedback && (
                <div className="voice-assistant__toast">
                    {feedback}
                </div>
            )}

            <button
                className={`voice-assistant__btn ${isListening ? 'listening' : ''}`}
                onClick={handleMicClick}
                title={isListening ? "Stop Listening" : "Voice Command"}
                aria-label="Voice Command"
            >
                {isListening ? <FiMicOff /> : <FiMic />}
                {isListening && <span className="voice-assistant__pulse"></span>}
            </button>
        </div>
    );
}
