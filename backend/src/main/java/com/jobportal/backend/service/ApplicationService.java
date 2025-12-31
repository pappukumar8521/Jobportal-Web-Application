package com.jobportal.backend.service;

import com.jobportal.backend.dto.ApplicationDTO;
import com.jobportal.backend.entity.Application;
import com.jobportal.backend.entity.Job;
import com.jobportal.backend.entity.User;
import com.jobportal.backend.repository.ApplicationRepository;
import com.jobportal.backend.repository.JobRepository;
import com.jobportal.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    public ApplicationDTO applyForJob(Long jobId, String candidateEmail) {
        if (jobId == null)
            throw new RuntimeException("Job ID cannot be null");
        Job job = jobRepository.findById(jobId).orElseThrow();
        User candidate = userRepository.findByEmail(candidateEmail).orElseThrow();

        if (applicationRepository.existsByJobAndCandidate(job, candidate)) {
            throw new RuntimeException("Already applied for this job");
        }

        Application application = new Application();
        application.setJob(job);
        application.setCandidate(candidate);
        application.setStatus("PENDING");
        application = applicationRepository.save(application);

        return mapToDTO(application);
    }

    public List<ApplicationDTO> getApplicationsByCandidate(String email) {
        User candidate = userRepository.findByEmail(email).orElseThrow();
        return applicationRepository.findByCandidate(candidate).stream().map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<ApplicationDTO> getApplicationsByJob(Long jobId) {
        if (jobId == null)
            throw new RuntimeException("Job ID cannot be null");
        Job job = jobRepository.findById(jobId).orElseThrow();
        return applicationRepository.findByJob(job).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public void updateStatus(Long id, String status) {
        if (id == null)
            throw new RuntimeException("Application ID cannot be null");
        Application application = applicationRepository.findById(id).orElseThrow();
        application.setStatus(status);
        applicationRepository.save(application);
    }

    private ApplicationDTO mapToDTO(Application application) {
        ApplicationDTO dto = new ApplicationDTO();
        dto.setId(application.getId());
        if (application.getJob() != null) {
            dto.setJobId(application.getJob().getId());
            dto.setJobTitle(application.getJob().getTitle());
            dto.setCompany(application.getJob().getCompany());
        }
        if (application.getCandidate() != null) {
            dto.setCandidateId(application.getCandidate().getId());
            dto.setCandidateName(application.getCandidate().getName());
        }
        dto.setStatus(application.getStatus());
        dto.setAppliedDate(application.getAppliedDate());
        return dto;
    }
}
