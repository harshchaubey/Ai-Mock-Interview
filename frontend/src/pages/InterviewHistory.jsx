import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const InterviewHistory = () => {
    return (
        <div className="min-h-screen bg-gray-900 p-8 text-white">
            <h1 className="text-4xl font-bold mb-4">Interview History</h1>
            <p>Select an interview from the dashboard to view detailed feedback here.</p>
        </div>
    );
};

export default InterviewHistory;
