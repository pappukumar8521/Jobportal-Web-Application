package com.jobportal.backend.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ApplicationDTO {
    private Long id;
    private Long jobId;
    private String jobTitle;
    private String company;
    private Long candidateId;
    private String candidateName;
    private String status;
    private LocalDateTime appliedDate;
}
