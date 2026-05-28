package com.interview.platform.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OpenAIService {

    private final RestTemplate restTemplate;

    @Value("${openai.api.key}")
    private String apiKey;

    @Value("${openai.api.url}")
    private String apiUrl;

    public String generateQuestion(String category, String difficulty) {
        String prompt = String.format("Generate one %s interview question for a candidate. Difficulty: %s. Only return the question string.", category, difficulty);
        return callOpenAI(prompt);
    }

    public String evaluateAnswer(String question, String answer) {
        String prompt = String.format("Evaluate this interview answer.\nQuestion: %s\nAnswer: %s\nProvide score out of 10, strengths, weaknesses, and suggestions. Output format: JSON with keys: score (number), strengths (string), weaknesses (string), suggestions (string).", question, answer);
        return callOpenAI(prompt);
    }

    private String callOpenAI(String prompt) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        Map<String, Object> requestBody = Map.of(
                "model", "gpt-3.5-turbo",
                "messages", List.of(
                        Map.of("role", "system", "content", "You are an expert technical interviewer."),
                        Map.of("role", "user", "content", prompt)
                ),
                "temperature", 0.7
        );

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        try {
            Map<String, Object> response = restTemplate.postForObject(apiUrl, entity, Map.class);
            if (response != null && response.containsKey("choices")) {
                List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");
                Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
                return (String) message.get("content");
            }
        } catch (Exception e) {
            e.printStackTrace();
            return "{\"score\": 0, \"strengths\": \"Error\", \"weaknesses\": \"Error\", \"suggestions\": \"Error communicating with AI\"}";
        }
        return "Error from OpenAI";
    }
}
