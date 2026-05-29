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
public class AiService {

    private final RestTemplate restTemplate;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    public String generateQuestion(String category, String difficulty) {
        String prompt = String.format("Generate one %s interview question for a candidate. Difficulty: %s. Only return the question string.", category, difficulty);
        try {
            return callGemini(prompt);
        } catch (Exception e) {
            System.err.println("Error generating question: " + e.getMessage());
            return "Could not generate a question. Please check if your Gemini API key is correct and valid.";
        }
    }

    public String evaluateAnswer(String question, String answer) {
        String prompt = String.format("Evaluate this interview answer.\nQuestion: %s\nAnswer: %s\nProvide score out of 10, strengths, weaknesses, and suggestions. Output format: JSON with keys: score (number), strengths (string), weaknesses (string), suggestions (string).", question, answer);
        try {
            return callGemini(prompt);
        } catch (Exception e) {
            System.err.println("Error evaluating answer: " + e.getMessage());
            return "{\"score\": 0, \"strengths\": \"Error\", \"weaknesses\": \"Error\", \"suggestions\": \"Error communicating with AI\"}";
        }
    }

    private String callGemini(String prompt) throws Exception {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(
                                Map.of("text", prompt)
                        ))
                )
        );

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        String url = apiUrl + "?key=" + apiKey;
        Map<String, Object> response = restTemplate.postForObject(url, entity, Map.class);

        if (response != null && response.containsKey("candidates")) {
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
            if (!candidates.isEmpty()) {
                Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
                List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                if (!parts.isEmpty()) {
                    String text = (String) parts.get(0).get("text");
                    if (text.startsWith("```json")) {
                        text = text.replaceAll("^```json\\n?", "").replaceAll("\\n?```$", "");
                    }
                    return text.trim();
                }
            }
        }
        throw new RuntimeException("Invalid response from Gemini: " + response);
    }
}
