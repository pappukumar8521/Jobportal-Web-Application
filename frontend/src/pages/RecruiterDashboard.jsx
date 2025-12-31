import React, { useState, useEffect } from 'react';
import JobService from '../services/job.service';
import ApplicationService from '../services/application.service';

const RecruiterDashboard = () => {
    const [myJobs, setMyJobs] = useState([]);
    const [newJob, setNewJob] = useState({ title: '', description: '', location: '', company: '' });
    const [selectedJobId, setSelectedJobId] = useState(null);
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchMyJobs();
    }, []);

    const fetchMyJobs = () => {
        JobService.getMyJobs().then(res => setMyJobs(res.data));
    };

    const handlePostJob = (e) => {
        e.preventDefault();
        JobService.createJob(newJob).then(() => {
            fetchMyJobs();
            setNewJob({ title: '', description: '', location: '', company: '' });
        });
    };

    const handleViewApplications = (jobId) => {
        setSelectedJobId(jobId);
        ApplicationService.getJobApplications(jobId).then(res => setApplications(res.data));
    };

    const handleUpdateStatus = (appId, status) => {
        ApplicationService.updateStatus(appId, status).then(() => {
            handleViewApplications(selectedJobId);
        });
    };

    return (
        <div className="container mt-5">
            <h2>Recruiter Dashboard</h2>

            <div className="row">
                <div className="col-md-6">
                    <div className="form-container">
                        <h3>Post a New Job</h3>
                        <form onSubmit={handlePostJob}>
                            <div className="form-group"><label>Title</label><input type="text" className="form-control" name="title" value={newJob.title} onChange={(e) => setNewJob({ ...newJob, title: e.target.value })} required /></div>
                            <div className="form-group"><label>Company</label><input type="text" className="form-control" name="company" value={newJob.company} onChange={(e) => setNewJob({ ...newJob, company: e.target.value })} required /></div>
                            <div className="form-group"><label>Location</label><input type="text" className="form-control" name="location" value={newJob.location} onChange={(e) => setNewJob({ ...newJob, location: e.target.value })} required /></div>
                            <div className="form-group"><label>Description</label><textarea className="form-control" name="description" value={newJob.description} onChange={(e) => setNewJob({ ...newJob, description: e.target.value })} required></textarea></div>
                            <button type="submit" className="btn-primary mt-2">Post Job</button>
                        </form>
                    </div>
                </div>

                <div className="col-md-6">
                    <h3>My Job Postings</h3>
                    {myJobs.map(job => (
                        <div key={job.id} className="job-card mb-2">
                            <h4>{job.title}</h4>
                            <button onClick={() => handleViewApplications(job.id)} className="btn-view">View Applicants</button>
                            <button onClick={() => JobService.deleteJob(job.id).then(fetchMyJobs)} className="btn-logout ml-2" style={{ backgroundColor: '#dc3545' }}>Delete</button>
                        </div>
                    ))}
                </div>
            </div>

            {selectedJobId && (
                <div className="mt-5">
                    <h3>Applications for Job ID: {selectedJobId}</h3>
                    <table className="table">
                        <thead>
                            <tr><th>Candidate</th><th>Status</th><th>Date</th><th>Action</th></tr>
                        </thead>
                        <tbody>
                            {applications.map(app => (
                                <tr key={app.id}>
                                    <td>{app.candidateName}</td>
                                    <td>{app.status}</td>
                                    <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                                    <td>
                                        <button onClick={() => handleUpdateStatus(app.id, 'ACCEPTED')} className="btn-view btn-sm">Accept</button>
                                        <button onClick={() => handleUpdateStatus(app.id, 'REJECTED')} className="btn-logout btn-sm ml-1">Reject</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RecruiterDashboard;
