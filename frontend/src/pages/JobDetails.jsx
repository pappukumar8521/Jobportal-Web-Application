import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import JobService from '../services/job.service';
import ApplicationService from '../services/application.service';
import AuthService from '../services/auth.service';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [message, setMessage] = useState('');
    const user = AuthService.getCurrentUser();
    const navigate = useNavigate();

    useEffect(() => {
        JobService.getJobById(id).then(
            (response) => setJob(response.data),
            (error) => console.error(error)
        );
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            await ApplicationService.apply(id);
            setMessage('Application submitted successfully!');
        } catch (err) {
            setMessage(err.response?.data?.message || 'Error submitting application');
        }
    };

    if (!job) return <div className="container mt-5">Loading job details...</div>;

    return (
        <div className="container mt-5">
            <div className="card-detail">
                <h1>{job.title}</h1>
                <h4>{job.company}</h4>
                <p className="text-muted">{job.location}</p>
                <hr />
                <h5>Job Description</h5>
                <p>{job.description}</p>
                <p><strong>Posted by:</strong> {job.recruiterName}</p>
                {user?.role !== 'RECRUITER' && (
                    <button onClick={handleApply} className="btn-primary mt-3">Apply Now</button>
                )}
                {message && <div className="alert mt-3">{message}</div>}
            </div>
        </div>
    );
};

export default JobDetails;
