# LLM Security Best Practices

## OWASP Top 10 for LLMs (2025)
1. **Prompt Injection**: Malicious input overrides system prompt
   - Mitigation: Input validation, delimiters, least privilege
2. **Data Leakage**: Training data extraction
   - Mitigation: Differential privacy, data sanitization
3. **Insecure Output Handling**: XSS via LLM output
   - Mitigation: Output encoding, content security policy
4. **Model Denial of Service**: Resource exhaustion
   - Mitigation: Rate limiting, max tokens, timeouts
5. **Supply Chain**: Compromised models/libraries
   - Mitigation: Model signing, dependency scanning
6. **Sensitive Information Disclosure**: PII in responses
   - Mitigation: PII redaction, access control
7. **Insecure Plugin Design**: Plugin vulnerabilities
   - Mitigation: Plugin sandboxing, permission scoping
8. **Excessive Agency**: Over-permissive tool access
   - Mitigation: Human-in-the-loop, action confirmation
9. **Overreliance**: Blind trust in LLM output
   - Mitigation: Citations, confidence scores, human review
10. **Model Theft**: Stealing model weights
    - Mitigation: API access control, watermarking
