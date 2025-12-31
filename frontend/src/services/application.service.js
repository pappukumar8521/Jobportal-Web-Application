import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:8080/api/applications/';

class ApplicationService {
    apply(jobId) {
        return axios.post(API_URL + 'candidate/apply/' + jobId, {}, { headers: authHeader() });
    }

    getMyApplications() {
        return axios.get(API_URL + 'candidate/my-applications', { headers: authHeader() });
    }

    getJobApplications(jobId) {
        return axios.get(API_URL + 'recruiter/job/' + jobId, { headers: authHeader() });
    }

    updateStatus(id, status) {
        return axios.put(API_URL + `recruiter/update-status/${id}?status=${status}`, {}, { headers: authHeader() });
    }
}

export default new ApplicationService();
