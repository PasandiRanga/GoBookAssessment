import React, { useState, useEffect } from 'react';
import { getDashboardStats, getAllTickets } from '../services/api';
import QrGenerator from './QrGenerator';
import './Dashboard.css';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [statsResponse, ticketsResponse] = await Promise.all([
                getDashboardStats(),
                getAllTickets()
            ]);
            setStats(statsResponse);
            setTickets(ticketsResponse);
        } catch (err) {
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading">Loading dashboard...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="dashboard">
            <h2>Admin Dashboard</h2>

            <div className="dashboard-layout">
                <div className="dashboard-main">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>Total Tickets</h3>
                            <p className="stat-number">{stats.totalTickets}</p>
                        </div>
                        <div className="stat-card">
                            <h3>Checked In</h3>
                            <p className="stat-number checked-in">{stats.checkedInTickets}</p>
                        </div>
                        <div className="stat-card">
                            <h3>Pending</h3>
                            <p className="stat-number pending">{stats.pendingTickets}</p>
                        </div>
                    </div>

                    <div className="ticket-type-stats">
                        <h3>Check-ins by Ticket Type</h3>
                        <div className="type-stats-grid">
                            {stats.ticketsByType.map((type) => (
                                <div key={type.ticket_ticketType} className="type-stat-card">
                                    <h4>{type.ticket_ticketType}</h4>
                                    <p>{type.checkedIn} / {type.total}</p>
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${(type.checkedIn / type.total) * 100}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="tickets-table">
                        <h3>All Tickets</h3>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Reference</th>
                                        <th>Type</th>
                                        <th>Status</th>
                                        <th>Created</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tickets.map((ticket) => (
                                        <tr key={ticket.id}>
                                            <td>{ticket.ticketReference}</td>
                                            <td>
                                                <span className={`ticket-type ${ticket.ticketType.toLowerCase()}`}>
                                                    {ticket.ticketType}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`status ${ticket.isCheckedIn ? 'checked-in' : 'pending'}`}>
                                                    {ticket.isCheckedIn ? 'Checked In' : 'Pending'}
                                                </span>
                                            </td>
                                            <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="dashboard-sidebar">
                    <QrGenerator />
                </div>
            </div>
        </div>
    );
}; export default Dashboard;