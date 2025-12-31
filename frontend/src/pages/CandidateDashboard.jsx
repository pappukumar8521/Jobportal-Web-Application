import React, { useState, useEffect } from 'react';
import ApplicationService from '../services/application.service';

const CandidateDashboard = () => {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        ApplicationService.getMyApplications().then(res => setApplications(res.data));
    }, []);

    return (
        <div className="container mt-5">
            <h2>My Job Applications</h2>
            <div className="mt-4">
                {applications.length > 0 ? (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Job Title</th>
                                <th>Company</th>
                                <th>Applied Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map(app => (
                                <tr key={app.id}>
                                    <td>{app.jobTitle}</td>
                                    <td>{app.company}</td>
                                    <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                                    <td>
                                        <span className={`status-badge ${app.status.toLowerCase()}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>You haven't applied to any jobs yet.</p>
                )}
            </div>
        </div>
    );
};

export default CandidateDashboard;
