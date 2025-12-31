package com.jobportal.backend.service;

import com.jobportal.backend.dto.JobDTO;
import com.jobportal.backend.entity.Job;
import com.jobportal.backend.entity.User;
import com.jobportal.backend.repository.JobRepository;
import com.jobportal.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    public JobDTO createJob(JobDTO jobDTO, String recruiterEmail) {
        User recruiter = userRepository.findByEmail(recruiterEmail).orElseThrow();
        Job job = new Job();
        job.setTitle(jobDTO.getTitle());
        job.setDescription(jobDTO.getDescription());
        job.setLocation(jobDTO.getLocation());
        job.setCompany(jobDTO.getCompany());
        job.setRecruiter(recruiter);
        Job savedJob = jobRepository.save(job);
        return mapToDTO(savedJob);
    }

    public List<JobDTO> getAllJobs() {
        return jobRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public List<JobDTO> getJobsByRecruiter(String email) {
        User recruiter = userRepository.findByEmail(email).orElseThrow();
        return jobRepository.findByRecruiter(recruiter).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public JobDTO getJobById(Long id) {
        if (id == null)
            throw new RuntimeException("Job ID cannot be null");
        Job job = jobRepository.findById(id).orElseThrow();
        return mapToDTO(job);
    }

    public void deleteJob(Long id) {
        if (id == null)
            throw new RuntimeException("Job ID cannot be null");
        jobRepository.deleteById(id);
    }

    private JobDTO mapToDTO(Job job) {
        JobDTO dto = new JobDTO();
        dto.setId(job.getId());
        dto.setTitle(job.getTitle());
        dto.setDescription(job.getDescription());
        dto.setLocation(job.getLocation());
        dto.setCompany(job.getCompany());
        if (job.getRecruiter() != null) {
            dto.setRecruiterId(job.getRecruiter().getId());
            dto.setRecruiterName(job.getRecruiter().getName());
        }
        return dto;
    }
}
