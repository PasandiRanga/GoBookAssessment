import React, { useState } from 'react';
import QrScanner from './QrScanner';
import ManualCheckIn from './ManualCheckIn';
import './CheckIn.css';

const CheckIn = () => {
    const [activeTab, setActiveTab] = useState('manual');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const handleCheckInSuccess = (message) => {
        setMessage(message);
        setMessageType('success');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleCheckInError = (error) => {
        setMessage(error);
        setMessageType('error');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="checkin-container">
            <div className="checkin-card">
                <h2>Event Check-in</h2>

                {message && (
                    <div className={`message ${messageType}`}>
                        {message}
                    </div>
                )}

                <div className="tab-container">
                    <button
                        className={`tab ${activeTab === 'manual' ? 'active' : ''}`}
                        onClick={() => setActiveTab('manual')}
                    >
                        Manual Entry
                    </button>
                    <button
                        className={`tab ${activeTab === 'qr' ? 'active' : ''}`}
                        onClick={() => setActiveTab('qr')}
                    >
                        QR Scanner
                    </button>
                </div>

                <div className="tab-content">
                    {activeTab === 'manual' ? (
                        <ManualCheckIn
                            onSuccess={handleCheckInSuccess}
                            onError={handleCheckInError}
                        />
                    ) : (
                        <QrScanner
                            onSuccess={handleCheckInSuccess}
                            onError={handleCheckInError}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default CheckIn;