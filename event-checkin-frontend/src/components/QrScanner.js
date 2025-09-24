import React, { useState, useEffect, useRef } from 'react';
import QrScanner from 'qr-scanner';
import { checkInTicket } from '../services/api';

const QrScannerComponent = ({ onSuccess, onError }) => {
    const [isScanning, setIsScanning] = useState(false);
    // const [manualInput, setManualInput] = useState('');
    const [cameraError, setCameraError] = useState('');
    const [hasCamera, setHasCamera] = useState(false);
    const videoRef = useRef(null);
    const qrScannerRef = useRef(null);

    useEffect(() => {
        // Checking if camera is available
        QrScanner.hasCamera().then(setHasCamera);

        return () => {

            if (qrScannerRef.current) {
                qrScannerRef.current.stop();
                qrScannerRef.current.destroy();
            }
        };
    }, []);

    const startScanning = async () => {
        if (!hasCamera) {
            setCameraError('No camera available on this device');
            return;
        }

        try {
            setIsScanning(true);
            setCameraError('');

            // Creating a QR code scanner
            qrScannerRef.current = new QrScanner(
                videoRef.current,
                async (result) => {
                    //if the QR code is detected
                    try {
                        setIsScanning(false);
                        qrScannerRef.current.stop();

                        // Process the scanned QR code
                        const response = await checkInTicket(result.data);
                        onSuccess(`QR Scanned Successfully: ${response.message}`);
                    } catch (error) {
                        onError(error.response?.data?.message || 'Check-in failed');
                        // If not deteceted, restart scan
                        setTimeout(() => {
                            if (qrScannerRef.current) {
                                qrScannerRef.current.start();
                                setIsScanning(true);
                            }
                        }, 2000);
                    }
                },
                {
                    onDecodeError: (error) => {
                    },
                    highlightScanRegion: true,
                    highlightCodeOutline: true,
                }
            );

            await qrScannerRef.current.start();
        } catch (error) {
            setIsScanning(false);
            if (error.name === 'NotAllowedError') {
                setCameraError('Camera permission denied. Please allow camera access and try again.');
            } else if (error.name === 'NotFoundError') {
                setCameraError('No camera found on this device.');
            } else {
                setCameraError(`Camera error: ${error.message}`);
            }
        }
    };

    const stopScanning = () => {
        if (qrScannerRef.current) {
            qrScannerRef.current.stop();
        }
        setIsScanning(false);
    };

    //Manual Input
    // const simulateQrScan = async () => {
    //     if (!manualInput.trim()) {
    //         onError('Please enter a ticket reference to simulate QR scan');
    //         return;
    //     }

    //     try {
    //         const response = await checkInTicket(manualInput.trim());
    //         onSuccess(`Manual Entry: ${response.message}`);
    //         setManualInput('');
    //     } catch (error) {
    //         onError(error.response?.data?.message || 'Check-in failed');
    //     }
    // };

    return (
        <div className="qr-scanner">
            <div className="scanner-area">
                {hasCamera ? (
                    <div className="camera-container">
                        <video
                            ref={videoRef}
                            className={`camera-view ${isScanning ? 'active' : ''}`}
                            style={{
                                width: '100%',
                                maxWidth: '400px',
                                height: '300px',
                                borderRadius: '8px',
                                display: isScanning ? 'block' : 'none'
                            }}
                        />
                        {!isScanning && (
                            <div className="scanner-placeholder">
                                <div className="scanner-inactive">
                                    <p>📷 Camera Ready</p>
                                    <small>Click "Start Camera" to begin scanning</small>
                                </div>
                            </div>
                        )}
                        {isScanning && (
                            <div className="scanning-overlay">
                                <p>Point camera at QR code to scan</p>
                                <div className="scanning-animation">
                                    <div className="scanner-line"></div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="scanner-placeholder">
                        <div className="scanner-inactive">
                            <p>📷 No Camera Available</p>
                            <small>Use manual entry below</small>
                        </div>
                    </div>
                )}
            </div>

            {cameraError && (
                <div className="camera-error">
                    <p>{cameraError}</p>
                </div>
            )}

            <div className="scanner-controls">
                {hasCamera && (
                    <div className="camera-controls">
                        <button
                            onClick={isScanning ? stopScanning : startScanning}
                            className={`camera-btn ${isScanning ? 'stop' : 'start'}`}
                        >
                            {isScanning ? '🛑 Stop Camera' : '📷 Start Camera'}
                        </button>
                    </div>
                )}

                {/* <div className="manual-entry">
                    <div className="form-group">
                        <label>Manual Entry (if camera unavailable)</label>
                        <input
                            type="text"
                            value={manualInput}
                            onChange={(e) => setManualInput(e.target.value)}
                            placeholder="Enter ticket reference"
                            onKeyPress={(e) => e.key === 'Enter' && simulateQrScan()}
                        />
                    </div>
                    <button
                        onClick={simulateQrScan}
                        disabled={!manualInput.trim()}
                        className="manual-btn"
                    >
                        ✅ Check In
                    </button>
                </div> */}
            </div>
        </div>
    );
};

export default QrScannerComponent;