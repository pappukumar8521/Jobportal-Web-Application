import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import JobService from '../services/job.service';

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        JobService.getAllJobs().then(
            (response) => {
                setJobs(response.data);
                setLoading(false);
            },
            (error) => {
                console.error('Error fetching jobs', error);
                setLoading(false);
            }
        );
    }, []);

    if (loading) return <div className="container mt-5">Loading jobs...</div>;

    return (
        <div className="container mt-5">
            <header className="home-header mb-4">
                <h1>Find Your Dream Job</h1>
                <p>Explore thousands of job opportunities from top companies</p>
            </header>
            <div className="job-list">
                {jobs.length > 0 ? (
                    jobs.map((job) => (
                        <div key={job.id} className="job-card mb-3">
                            <h3>{job.title}</h3>
                            <p><strong>Company:</strong> {job.company}</p>
                            <p><strong>Location:</strong> {job.location}</p>
                            <Link to={`/job/${job.id}`} className="btn-view">View Details</Link>
                        </div>
                    ))
                ) : (
                    <p>No jobs available at the moment.</p>
                )}
            </div>
        </div>
    );
};

export default Home;
