import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:8080/api/jobs/';

class JobService {
    getAllJobs() {
        return axios.get(API_URL + 'public/all');
    }

    getJobById(id) {
        return axios.get(API_URL + 'public/' + id);
    }

    createJob(job) {
        return axios.post(API_URL + 'recruiter/create', job, { headers: authHeader() });
    }

    getMyJobs() {
        return axios.get(API_URL + 'recruiter/my-jobs', { headers: authHeader() });
    }

    deleteJob(id) {
        return axios.delete(API_URL + 'recruiter/delete/' + id, { headers: authHeader() });
    }
}

export default new JobService();
