# Function Health Take Home Assignment
## Setup steps
Install Node.js using the method of your choice:
https://nodejs.org/en/download

Install Playwright using the *npm/yarn/pnpm* commands found below or install the VS Code Extension if you are using that IDE:
https://playwright.dev/docs/intro#installing-playwright

Run the tests by running the *npm/yarn/pnpm* commands found below in the root directory of this repository:
https://playwright.dev/docs/intro#running-the-example-test

Alternatively, you can run the tests individually or as a suite in VS Code by following the instructions below:
https://playwright.dev/docs/getting-started-vscode#running-your-tests
## Reasons for test cases chosen to automate
I chose to automate the 'Schedule MRI Scan with Skeletal and Neurological Assessment plus Lungs CT Scan and Heart CT Scan addons' test case because it would go through the entire booking process from sign up for a new account to payment for the member's scan(s) of choice. It let me become very familiar with the member portal and with all of its different components.

I also chose to automate the 'Schedule Heart CT Scan with ${name}' test case because it let me use parametrized tests in Playwright. I thought it was a perfect fit for the prescan questions that a member sees when signing up for a Heart CT Scan. I believe there should be a good portion of people signing up for a Heart CT Scan that would answer yes to at least one of those questions. So this test case makes sure that they would be prohibited from receiving a Heart CT Scan if they were at risk.
## Bugs noticed
If you choose all the appointment time slots and then go back to change the first appointment's time slots, it is possible to book dates/times that conflict with the already selected time slots for the second appointment:
![alt text](image.png)
I was able to hit the Continue button and submit payment without any errors:
![alt text](image-1.png)
I also noticed one of the members that I created has their appointments appear in the user facing dashboard but they do not show up in the member section of the dashboard:
![alt text](image-2.png)
![alt text](image-3.png)
It is possible to access the member when clicking on the appointment in the appointment list though:
https://staging-hub.ezra.com/members/ef9b1494-ff4c-45c6-a6ba-b07faf730c88
## Scalability and future considerations
For scalability in the future, I would set up a GitHub Actions workflow to be able to run these tests when there were changes pushed to the dashboard code. As part of that GitHub Actions workflow, I would make it possible to run the tests against different environments and not just staging.

Some other future considerations, I would store the credentials and PII I currently have directly in the tests in a secure storage place instead. Some options are directly in GitHub or with a 3rd party option that the company is using or looking to use (something like [Hashicorp Vault](https://github.com/hashicorp/vault)).