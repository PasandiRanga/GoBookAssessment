import React, { useState } from 'react';
import { getQrCodeByReference } from '../services/api';
import './QrGenerator.css';

const QrGenerator = () => {
    const [referenceNumber, setReferenceNumber] = useState('');
    const [qrCodeData, setQrCodeData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const generateQrCode = async () => {
        if (!referenceNumber.trim()) {
            setError('Please enter a reference number');
            return;
        }

        try {
            setLoading(true);
            setError('');
            const response = await getQrCodeByReference(referenceNumber.trim());
            setQrCodeData(response);
        } catch (err) {
            if (err.response?.status === 404) {
                setError('Ticket not found with this reference number');
            } else {
                setError('Failed to generate QR code. Please try again.');
            }
            setQrCodeData(null);
        } finally {
            setLoading(false);
        }
    };

    const downloadQrCode = () => {
        if (!qrCodeData?.qrCode) return;

        // Creating the download link
        const link = document.createElement('a');
        link.href = qrCodeData.qrCode;
        link.download = `qr-code-${qrCodeData.ticketReference}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        generateQrCode();
    };

    const clearResult = () => {
        setQrCodeData(null);
        setError('');
        setReferenceNumber('');
    };

    return (
        <div className="qr-generator">
            <h3>Generate QR Code</h3>
            <p className="description">
                Enter a ticket reference number to generate and download its QR code.
            </p>

            <form onSubmit={handleSubmit} className="qr-form">
                <div className="input-field">
                    <input
                        type="text"
                        value={referenceNumber}
                        onChange={(e) => setReferenceNumber(e.target.value)}
                        placeholder="Enter reference number (e.g., VIP001, STD001)"
                        className="reference-input"
                        disabled={loading}
                    />
                </div>
                <button
                    type="submit"
                    className="generate-btn"
                    disabled={loading || !referenceNumber.trim()}
                >
                    {loading ? 'Generating...' : 'Generate QR'}
                </button>
            </form>            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {qrCodeData && (
                <div className="qr-result">
                    <div className="qr-info">
                        <h4>QR Code for: {qrCodeData.ticketReference}</h4>
                    </div>

                    <div className="qr-display">
                        <img
                            src={qrCodeData.qrCode}
                            alt={`QR Code for ${qrCodeData.ticketReference}`}
                            className="qr-image"
                        />
                    </div>

                    <div className="qr-actions">
                        <button
                            onClick={downloadQrCode}
                            className="download-btn"
                        >
                            Download QR Code
                        </button>
                        <button
                            onClick={clearResult}
                            className="clear-btn"
                        >
                            Generate Another
                        </button>
                    </div>

                    <div className="usage-note">
                        <p><strong>How to test:</strong></p>
                        <ul>
                            <li>Download the QR code image</li>
                            <li>Go to the Check-In page</li>
                            <li>Use the QR scanner to scan the downloaded image</li>
                            <li>The system should recognize and process the ticket</li>
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QrGenerator;