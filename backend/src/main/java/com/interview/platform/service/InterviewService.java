package com.interview.platform.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.interview.platform.dto.*;
import com.interview.platform.entity.*;
import com.interview.platform.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InterviewService {

    private final InterviewSessionRepository sessionRepository;
    private final InterviewQuestionRepository questionRepository;
    private final UserRepository userRepository;
    private final OpenAIService openAIService;
    private final ObjectMapper objectMapper;

    public QuestionDto startInterview(StartInterviewRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        
        InterviewSession session = InterviewSession.builder()
                .user(user)
                .category(request.getCategory())
                .difficulty(request.getDifficulty())
                .requestedQuestionsCount(request.getQuestionsCount())
                .startTime(LocalDateTime.now())
                .build();
        session = sessionRepository.save(session);

        String questionText = openAIService.generateQuestion(request.getCategory(), request.getDifficulty());
        
        InterviewQuestion question = InterviewQuestion.builder()
                .interviewSession(session)
                .questionText(questionText)
                .build();
        question = questionRepository.save(question);

        return QuestionDto.builder()
                .questionId(question.getId())
                .text(questionText)
                .currentQuestionNumber(1)
                .totalQuestions(session.getRequestedQuestionsCount())
                .isFinished(false)
                .build();
    }

    public QuestionDto submitAnswer(Long questionId, SubmitAnswerRequest request) {
        InterviewQuestion question = questionRepository.findById(questionId).orElseThrow();
        question.setUserAnswer(request.getAnswer());

        String evalJson = openAIService.evaluateAnswer(question.getQuestionText(), request.getAnswer());
        
        try {
            EvaluationDto eval = objectMapper.readValue(evalJson, EvaluationDto.class);
            question.setScore(eval.getScore());
            question.setStrengths(eval.getStrengths());
            question.setWeaknesses(eval.getWeaknesses());
            question.setImprovementSuggestions(eval.getSuggestions());
        } catch (Exception e) {
            question.setScore(0.0);
            question.setStrengths("Parse error");
            question.setWeaknesses("Parse error");
            question.setImprovementSuggestions(evalJson);
        }
        questionRepository.save(question);

        InterviewSession session = question.getInterviewSession();
        int currentCount = session.getQuestions().size();
        
        if (currentCount < session.getRequestedQuestionsCount()) {
            String nextQuestionText = openAIService.generateQuestion(session.getCategory(), session.getDifficulty());
            InterviewQuestion nextQuestion = InterviewQuestion.builder()
                    .interviewSession(session)
                    .questionText(nextQuestionText)
                    .build();
            nextQuestion = questionRepository.save(nextQuestion);
            
            return QuestionDto.builder()
                    .questionId(nextQuestion.getId())
                    .text(nextQuestionText)
                    .currentQuestionNumber(currentCount + 1)
                    .totalQuestions(session.getRequestedQuestionsCount())
                    .isFinished(false)
                    .build();
        } else {
            session.setEndTime(LocalDateTime.now());
            double total = session.getQuestions().stream().mapToDouble(q -> q.getScore() != null ? q.getScore() : 0.0).sum();
            session.setTotalScore(total / session.getRequestedQuestionsCount());
            sessionRepository.save(session);
            
            return QuestionDto.builder()
                    .isFinished(true)
                    .build();
        }
    }
    
    public List<InterviewSession> getHistory(String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        return sessionRepository.findByUserIdOrderByStartTimeDesc(user.getId());
    }
}
