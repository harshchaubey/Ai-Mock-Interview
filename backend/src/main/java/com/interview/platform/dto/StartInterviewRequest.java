package com.interview.platform.dto;
import lombok.Data;
@Data
public class StartInterviewRequest {
    private String category;
    private String difficulty;
    private Integer questionsCount;
}
