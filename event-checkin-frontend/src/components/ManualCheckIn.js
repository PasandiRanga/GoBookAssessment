import React, { useState } from 'react';
import { checkInTicket } from '../services/api';

const ManualCheckIn = ({ onSuccess, onError }) => {
    const [ticketReference, setTicketReference] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!ticketReference.trim()) {
            onError('Please enter a ticket reference');
            return;
        }

        setLoading(true);
        try {
            const response = await checkInTicket(ticketReference.trim());
            onSuccess(response.message);
            setTicketReference('');
        } catch (error) {
            onError(error.response?.data?.message || 'Check-in failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="manual-checkin">
            <div className="form-group">
                <label htmlFor="ticketReference">Ticket Reference</label>
                <input
                    type="text"
                    id="ticketReference"
                    value={ticketReference}
                    onChange={(e) => setTicketReference(e.target.value)}
                    placeholder="Enter ticket reference (e.g., VIP001)"
                    disabled={loading}
                />
            </div>
            <button type="submit" disabled={loading} className="checkin-btn">
                {loading ? 'Checking in...' : 'Check In'}
            </button>
        </form>
    );
};

export default ManualCheckIn;