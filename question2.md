# Question 2
## Part 1
1. Begin the Medical Questionnaire after setting up a scan
2. Choose the *Another person* option when asked about getting a scan for yourself or for another person
3. Verify that the member gets a message that *Each person needs their own Ezra account* and that they are asked to sign out and create a new account for the person they would like to book a scan for
## Part 2
1. GET request to https://stage-api.ezra.com/individuals/api/members to get current member's information
2. GET request to https://stage-api.ezra.com/diagnostics/api/medicalfiles/identification
3. GET request to https://stage-api.ezra.com/diagnostics/api/medicaldata/forms/mq/submissions/{UUID}/detail to check for past medical questionnaire submissions and if this is the member's first questionnaire
4. POST request to https://stage-api.ezra.com/diagnostics/api/medicaldata/forms/mq/submissions/{member_id}/{UUID_from_step_3} to get a submission ID
5. GET request to https://stage-api.ezra.com/diagnostics/api/medicaldata/forms/mq/submissions/{submission_id_from_step_4}/data to get current answers to questions
6. POST request to 
https://stage-api.ezra.com/diagnostics/api/medicaldata/forms/mq/submissions/{submission_id_from_step_4}/data with { "key": "bookingFor", "value": "\"Another person\"", "hasAnswer": true} as the payload
7. POST request to https://stage-api.ezra.com/diagnostics/api/medicaldata/forms/mq/submissions/{submission_id_from_step_4}/complete
8. Validate that the POST request in step 7 has "isRejected" as true and "cancellationReasonCode" as "BOOKINGFORANOTHERPERSON"

## Part 3
A good way to manage the security quality of endpoints that transfer sensitive data is to run a good mixutre of [Dynamic Application Security Testing](https://owasp.org/www-community/Vulnerability_Scanning_Tools) tools, [Static Application Security Testing](https://owasp.org/www-community/Source_Code_Analysis_Tools) tools, and [Software Composition Analysis](https://owasp.org/www-community/Component_Analysis) tools against them. Regular use of those tools by engineers working on those endpoints will raise awareness of any security risks that are present or could be introduced with new code.

This would require employees to invest their time and energy into becoming familiar with these security tools that they could have used towards just working on the application by developing features or reducing tech debt. To save on the time and energy investment, regular penetration tests performed by 3rd parties could be done instead. However, I believe it is a worthwhile investment since the more people that know about common security issues like the [OWASP Top 10](https://owasp.org/Top10/2025/) and how to prevent them, the safer the whole company will become. One advantage of having 3rd party security analysis done is they can look at your application from a different perspective and they would have a very deep breadth of knowledge and techniques from being focused solely on security.