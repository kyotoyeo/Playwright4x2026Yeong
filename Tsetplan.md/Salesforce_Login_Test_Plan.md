# Salesforce Sandbox Login and Session Test Plan

## 1. Test Plan ID and Title

- **Test Plan ID:** TP-SF-SANDBOX-LOGIN-001
- **Title:** Salesforce Sandbox Login and Session Test Plan
- **Application:** Salesforce (sandbox)
- **Feature:** Username/password login and authenticated session behavior
- **Workflow:** Guided
- **Plan Status:** Proposed; expected behavior and environment details require confirmation

## 2. Objective and References

### Objective

Define manual and Selenium-based test coverage for Salesforce sandbox login, selected account states, logout, session timeout, and protected-page access. This document describes planned testing only; no tests have been executed.

### References

- Generic QA template: [03_RICE_POT_Generic_QA_Template.md](03_RICE_POT_Generic_QA_Template.md)
- Source problem statement: [01_Problem_Statement.md](01_Problem_Statement.md)
- Anti-hallucination guidance: [02_Anti_Hallucinations.md](02_Anti_Hallucinations.md)
- Business requirements and acceptance criteria: Not provided
- Sandbox login URL: Not provided
- User-confirmed planning inputs: Responses gathered during test-plan intake; see this plan's scope and open questions

The source problem statement references `https://login.salesforce.com/?locale=in`, which is a production login URL and is not treated as the sandbox target. Obtain and verify the sandbox URL before execution.

## 3. In Scope and Out of Scope

### In Scope

- Manual functional testing and Selenium UI automation planning for username/password login
- Successful login scenarios for active standard and active admin accounts
- Invalid username/password scenarios, including retry after a failed attempt
- Login attempts using pre-locked, disabled, and expired-password accounts
- Expired-password login response only; password change and reset workflows are excluded
- Logout, session timeout, and access to protected pages before and after authentication
- Browser coverage planning for Chrome, Firefox, Microsoft Edge, and Safari
- Regression testing of the agreed login and session scenarios after relevant changes

### Out of Scope

- SSO, MFA, passwordless authentication, and identity-provider testing
- Password change or password reset workflows
- Account registration, account administration, and unrelated Salesforce features
- Load, performance, penetration, and security testing
- Testing production; the target is a sandbox
- Automated implementation details beyond the agreed Selenium stack and approved scenarios

The lockout threshold and recovery policy are not defined. Testing a pre-locked account is in scope; generating repeated failures to trigger a lockout is pending policy confirmation.

## 4. Requirements and Planned Coverage

No product requirement IDs or acceptance criteria were supplied. The following local IDs are proposed for planning only; they are not Salesforce requirement identifiers. Expected outcomes marked as proposed must be confirmed before execution.

| Local Requirement ID | Proposed Requirement | Risk | Planned Coverage | Status |
| --- | --- | --- | --- | --- |
| LREQ-01 | An active standard user or admin can authenticate with valid credentials. | High | Manual and automated positive login; verify an approved authenticated-state indicator. | Proposed; success indicator not provided |
| LREQ-02 | Incorrect credentials do not authenticate a user, and the user can retry. | High | Invalid username, invalid password, and retry scenarios; verify no authenticated session is created. | Retry is user-confirmed; exact behavior and assertion not provided |
| LREQ-03 | A pre-locked account cannot authenticate. | High | Attempt login with an approved pre-locked account; verify the approved denial state. | Proposed; lockout policy and response not provided |
| LREQ-04 | A disabled account cannot authenticate. | High | Attempt login with an approved disabled account; verify the approved denial state. | Proposed; response not provided |
| LREQ-05 | An expired-password account receives the approved login response and is not treated as authenticated. | High | Verify the login response only; do not test password change or reset. | Proposed; exact response not provided |
| LREQ-06 | Logout and session timeout end access to authenticated content. | High | Verify logout, timeout behavior, and protected-page access after the session ends. | Proposed; timeout duration and expected redirect/state not provided |
| LREQ-07 | Agreed login and session behavior is consistent across the target browsers. | Medium | Run applicable approved scenarios in Chrome, Firefox, Edge, and Safari. | Planned; OS and Safari execution platform not provided |

## 5. Test Approach, Levels, and Types

### Test Levels

- End-to-end UI testing of the sandbox login and session workflow
- Browser compatibility testing for the selected browser targets
- Regression testing for agreed high-risk login and session scenarios

### Test Types

- Functional positive testing
- Negative authentication testing
- Account-state testing for active, pre-locked, disabled, and expired-password accounts
- Session and logout testing
- Cross-browser testing
- Manual testing and Selenium automation

Performance, load, penetration, and security testing are excluded. This test plan does not claim that authentication is secure based solely on UI scenarios.

### Proposed Test Sequence

1. Confirm the sandbox URL, access, account state, approved behaviors, and browser/OS matrix.
2. Review and approve scenario-level expected results and test data prerequisites.
3. Perform a manual smoke check of sandbox availability and login-page access.
4. Execute positive login scenarios for active standard and admin accounts.
5. Execute invalid-credential and retry scenarios.
6. Execute pre-locked, disabled, and expired-password account scenarios.
7. Verify logout, session timeout, and protected-page access behavior.
8. Repeat applicable scenarios across the approved browsers.
9. Run the agreed Selenium automation and regression set after test scripts and assertions are reviewed.
10. Record results, defects, blocked scenarios, and unresolved risks.

Automation must not encode guessed locators, error messages, redirect destinations, or session indicators. Confirm those against approved requirements and the sandbox before implementation.

## 6. Environment, Tools, Access, and Test Data

| Item | Value |
| --- | --- |
| Environment | Salesforce sandbox |
| Sandbox URL | Not provided |
| Application | Salesforce |
| Authentication in scope | Username and password |
| Authentication out of scope | SSO, MFA, and passwordless |
| Test approach | Manual and Selenium automation |
| Automation stack from source problem statement | Selenium, Java, TestNG, and Maven |
| Selenium, Java, TestNG, and Maven versions | Not provided |
| Browser targets | Chrome, Firefox, Microsoft Edge, and Safari |
| Operating systems | Not provided |
| Safari execution platform | Not provided; confirm supported macOS/Safari setup before execution |
| Test accounts | User reports approved accounts are available for active standard, active admin, locked, disabled, and expired-password states |
| Credentials and secrets | Not collected; retrieve only through an approved secret mechanism |
| Defect-management system | Not provided |
| Evidence storage | Not provided |

Before testing, confirm that accounts are synthetic or otherwise approved for testing, account states are known, access is authorized, and test data can be reset or restored. Do not put credentials, session tokens, or MFA secrets in test artifacts, source control, or reports.

## 7. Entry and Exit Criteria

### Proposed Entry Criteria

- Sandbox URL and access are confirmed.
- Approved expected behavior is documented for valid and invalid login, locked and disabled accounts, expired passwords, logout, session timeout, and protected-page access.
- Approved test accounts for each selected account state are available and their state has been verified.
- Browser and operating-system targets, including the Safari execution platform, are confirmed.
- Selenium, Java, TestNG, and Maven versions and browser driver/runtime prerequisites are agreed.
- Manual scenarios and automation assertions are reviewed against approved requirements.
- Defect severity definitions and reporting process are agreed.

### Proposed Exit Criteria

- All approved high-priority scenarios have an execution result in every required browser, or an approved exception is recorded.
- No unresolved Critical or High defects remain, using the organization's severity definitions; any exception has explicit stakeholder acceptance.
- Failed, blocked, skipped, and passed scenarios are reported separately.
- Defects include reproducible steps and non-sensitive evidence where available.
- Requirement-to-coverage mapping and residual risks are reviewed.
- Test lead and business/engineering approvers accept the test summary.

These are proposed criteria and require stakeholder approval. No pass threshold or severity convention was supplied.

## 8. Roles, Responsibilities, Estimates, and Schedule

| Role | Responsibility |
| --- | --- |
| QA/Test Lead | Confirm scope, requirements, priorities, entry/exit criteria, and final reporting |
| QA Engineer | Prepare manual scenarios and approved test data, execute tests, record results and evidence |
| QA Automation Engineer | Implement and maintain approved Selenium scenarios after behavior and selectors are confirmed |
| Salesforce/Environment Owner | Provide sandbox URL, access, account provisioning, and environment support |
| Developer/Engineering Owner | Investigate defects and confirm fixes |
| Product Owner/Business Analyst | Confirm authentication behavior and acceptance criteria |
| Stakeholder/Approver | Approve scope, exceptions, and exit status |

Named owners, effort estimates, and calendar dates are **Not provided**. The proposed sequence is environment and requirement confirmation, test design, manual execution, automation implementation/execution, regression, and reporting. Scheduling requires owner and availability confirmation.

## 9. Defect Management and Reporting

- Log defects in the agreed defect-management system; system name is **Not provided**.
- Record defect ID, title, environment/browser, account state (without credentials), preconditions, reproducible steps, expected result, actual result, evidence, severity, priority, and reproduction status.
- Do not include passwords, tokens, or other secrets in defect records or screenshots.
- Use organization-defined severity and priority conventions. If unavailable, mark values as proposed and obtain triage agreement.
- Triage blocking login and session defects with the Salesforce/environment and engineering owners.
- Proposed reporting cadence: after each execution batch and at the final checkpoint.
- Report planned, executed, passed, failed, blocked, and skipped scenarios separately, along with defects and unresolved risks.

## 10. Risks, Dependencies, Assumptions, and Open Questions

### Risks and Dependencies

| Risk or Dependency | Impact | Mitigation |
| --- | --- | --- |
| Sandbox URL and behavior are not provided | Test design and execution cannot be grounded in the target environment | Obtain the approved sandbox URL and verify access before execution |
| Login success state and error responses are unknown | Assertions could encode incorrect behavior | Confirm observable outcomes with requirements and the product owner |
| Lockout threshold and recovery policy are unknown | Lockout-trigger scenarios may lock out accounts or create operational risk | Use pre-locked accounts only until a policy and test procedure are approved |
| Safari platform and operating systems are unknown | Requested browser coverage may not be executable as planned | Confirm supported OS/browser matrix and driver availability |
| Stack versions are unknown | Automation compatibility and reproducibility may be affected | Confirm supported versions before implementation |
| Account state setup/reset process is unknown | Tests may be blocked or affect shared accounts | Document account ownership, state provisioning, and reset procedures |
| Session timeout duration and behavior are unknown | Session tests cannot have reliable timing/assertions | Obtain approved timeout behavior and test-environment configuration |

### Assumptions

- The target is a Salesforce sandbox, not production.
- Username/password login is the only authentication flow in scope.
- MFA, SSO, and passwordless flows are excluded, despite the initial selection, based on the later scope clarification.
- Manual and Selenium-based testing are both desired.
- Selenium, Java, TestNG, and Maven are the intended automation stack because they are named in the source problem statement; versions remain unconfirmed.
- Chrome, Firefox, Edge, and Safari are requested browser targets; operating systems remain unconfirmed.
- Approved accounts for all selected account states are available, as reported during intake.
- A failed login allows another attempt, as confirmed during intake; details of the retry behavior are not provided.
- No tests have been executed.

### Open Questions

1. What is the approved Salesforce sandbox login URL?
2. What page, URL, or other observable state confirms successful authentication for standard and admin users?
3. What is the approved message/state for invalid credentials, locked accounts, disabled accounts, and expired passwords?
4. What is the lockout threshold and account recovery/unlock process?
5. What is the session timeout duration, and what should users see after timeout?
6. What protected page or resource should be checked before and after authentication/logout?
7. Which operating systems and versions are required for Chrome, Firefox, Edge, and Safari?
8. Which Selenium, Java, TestNG, and Maven versions are approved?
9. What defect-management tool, severity definitions, evidence location, and reporting cadence are required?
10. Who are the named plan owner, environment owner, and approvers, and what dates/estimates apply?

## 11. Suspension and Resumption Criteria

### Suspension Criteria

- Sandbox is unavailable or the approved login URL cannot be reached.
- Required accounts are unavailable, in an unexpected state, or cannot be restored safely.
- A blocking defect prevents meaningful login or session testing.
- Expected behavior or access requirements conflict and cannot be resolved.
- Browser/OS configuration prevents reproducible execution.
- Testing risks affecting production, shared user data, or unauthorized accounts.

### Resumption Criteria

- Sandbox and required dependencies are restored.
- Account access and state have been verified and approved.
- Blocking defects or configuration issues are resolved and retested.
- Conflicting requirements are resolved and scenarios updated.
- Any affected test data is reset or re-provisioned with owner approval.

## 12. Test Deliverables and Approval

### Proposed Deliverables

- Reviewed Salesforce sandbox login and session test plan
- Requirement-to-coverage mapping using clearly identified local planning IDs
- Reviewed manual scenarios and approved Selenium automation scenarios
- Execution results and non-sensitive evidence after testing is performed
- Defect records and final test summary after execution
- Open-risk and unresolved-question log

This deliverable is a proposed plan, not evidence that tests, automation, or environment checks have been completed.

### Approval

| Approver | Role | Decision | Date |
| --- | --- | --- | --- |
| Not provided | QA/Test Lead | Pending | Not provided |
| Not provided | Product Owner/Business Analyst | Pending | Not provided |
| Not provided | Salesforce/Engineering Owner | Pending | Not provided |

**Current plan status:** Proposed; sandbox URL, approved expected outcomes, execution matrix, versions, owners, and dates remain to be confirmed.
