package com.interview.platform.controller;

import com.interview.platform.dto.*;
import com.interview.platform.entity.InterviewSession;
import com.interview.platform.service.InterviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interview")
@RequiredArgsConstructor
public class InterviewController {

    private final InterviewService interviewService;

    @PostMapping("/start")
    public ResponseEntity<QuestionDto> startInterview(@RequestBody StartInterviewRequest request, Authentication auth) {
        return ResponseEntity.ok(interviewService.startInterview(request, auth.getName()));
    }

    @PostMapping("/question/{id}/answer")
    public ResponseEntity<QuestionDto> submitAnswer(@PathVariable Long id, @RequestBody SubmitAnswerRequest request) {
        return ResponseEntity.ok(interviewService.submitAnswer(id, request));
    }

    @GetMapping("/history")
    public ResponseEntity<List<InterviewSession>> getHistory(Authentication auth) {
        return ResponseEntity.ok(interviewService.getHistory(auth.getName()));
    }
}
