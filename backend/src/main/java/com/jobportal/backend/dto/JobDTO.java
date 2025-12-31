package com.jobportal.backend.dto;

import lombok.Data;

@Data
public class JobDTO {
    private Long id;
    private String title;
    private String description;
    private String location;
    private String company;
    private Long recruiterId;
    private String recruiterName;
}
