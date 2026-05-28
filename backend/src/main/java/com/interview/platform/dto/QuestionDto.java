package com.interview.platform.dto;
import lombok.Data;
import lombok.Builder;
@Data
@Builder
public class QuestionDto {
    private Long questionId;
    private String text;
    private Integer currentQuestionNumber;
    private Integer totalQuestions;
    private boolean isFinished;
}
