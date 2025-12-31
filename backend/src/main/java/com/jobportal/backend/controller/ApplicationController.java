package com.jobportal.backend.controller;

import com.jobportal.backend.dto.ApplicationDTO;
import com.jobportal.backend.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping("/candidate/apply/{jobId}")
    public ResponseEntity<ApplicationDTO> apply(@PathVariable Long jobId, Authentication authentication) {
        return ResponseEntity.ok(applicationService.applyForJob(jobId, authentication.getName()));
    }

    @GetMapping("/candidate/my-applications")
    public ResponseEntity<List<ApplicationDTO>> getMyApplications(Authentication authentication) {
        return ResponseEntity.ok(applicationService.getApplicationsByCandidate(authentication.getName()));
    }

    @GetMapping("/recruiter/job/{jobId}")
    public ResponseEntity<List<ApplicationDTO>> getJobApplications(@PathVariable Long jobId) {
        return ResponseEntity.ok(applicationService.getApplicationsByJob(jobId));
    }

    @PutMapping("/recruiter/update-status/{id}")
    public ResponseEntity<Void> updateStatus(@PathVariable Long id, @RequestParam String status) {
        applicationService.updateStatus(id, status);
        return ResponseEntity.ok().build();
    }
}
