# QUALITATIVE RISK ASSESSMENT PLAN
## Employee Management System (EMS)

**Project:** Employee Management System  
**Technology Stack:** React, TypeScript, Vite, Chakra UI, Supabase  
**Assessment Method:** 5×5 Likelihood–Impact Risk Matrix

---

## 1. Introduction

The Employee Management System (EMS) is designed to manage employee information and system user accounts. It stores personal information, including employee names, email addresses, and phone numbers.

The system supports two primary access levels: Administrator and Regular User. These roles have different permissions to ensure that employee information is accessible only to authorized users.

This Qualitative Risk Assessment Plan identifies possible security threats, vulnerabilities, and risks that could affect the confidentiality, integrity, and availability of the system.

The purpose of this assessment is to identify potential risks, prioritize security concerns, and recommend appropriate controls to protect employee information and maintain reliable system operations.

## 2. Scope and Asset Identification

The assessment covers the EMS application, its database, authentication mechanisms, access controls, Supabase Edge Functions, and supporting infrastructure.

The following assets are included:

| Asset | Description | Importance |
|---|---|---|
| `ems-employees` table | Stores employee information. | High |
| Employee personal information | First name, middle name, last name, and extension name. | Medium |
| Employee email | Stores employee email addresses. | High |
| Employee phone | Stores encrypted employee phone numbers. | High |
| `ems-users` table | Stores system user accounts and roles. | Critical |
| Authentication system | Handles login, logout, and user sessions. | Critical |
| Role-based access control | Separates Administrator and Regular User permissions. | Critical |
| Supabase REST API | Provides database access and operations. | Critical |
| Row Level Security (RLS) | Restricts direct database access according to configured policies. | Critical |
| Supabase Edge Functions | Handles privileged employee and user-management operations, authorization, and phone encryption. | Critical |
| Employee directory view | Provides Regular Users access to permitted employee information. | High |
| API keys and environment secrets | Allow the application and backend functions to communicate securely with Supabase. | Critical |
| Account setup links | Allow invited users to establish their accounts. | High |
| Application interface | Provides access to employee and user-management features. | Medium |
| Database backups and recovery | Support restoration following data loss. | High |
| Application hosting | Makes the EMS accessible to authorized users. | Medium |

**Note:** The EMS uses the original employee table columns. No additional custom employee columns were added for the role-based permission implementation.

## 3. Risk Assessment Methodology

The assessment uses a 5×5 Likelihood–Impact Matrix.

Each identified risk receives two numerical values:

- **Likelihood (L):** The possibility that a threat will occur.
- **Impact (I):** The severity of the consequences if the threat occurs.

The overall risk score is calculated using:

**Risk Score = Likelihood × Impact**

### 3.1 Likelihood Scale

| Score | Rating | Description |
|---|---|---|
| 1 | Rare | Very unlikely to happen. |
| 2 | Unlikely | Could happen, but not expected frequently. |
| 3 | Possible | May happen under certain circumstances. |
| 4 | Likely | Expected to happen in some situations. |
| 5 | Almost Certain | Expected to happen frequently or repeatedly. |

### 3.2 Impact Scale

| Score | Rating | Description |
|---|---|---|
| 1 | Insignificant | Minimal effect on the system. |
| 2 | Minor | Small disruption with limited consequences. |
| 3 | Moderate | Noticeable disruption or limited data impact. |
| 4 | Major | Significant disruption or exposure of sensitive information. |
| 5 | Severe | Serious privacy breach, major data compromise, or loss of administrative control. |

### 3.3 Risk Rating and Action Thresholds

| Risk Score | Rating | Required Action |
|---|---|---|
| 1–4 | Low | Acceptable with routine monitoring. |
| 5–9 | Medium | Monitor and plan appropriate improvements. |
| 10–15 | High | Prioritize mitigation and implement security controls. |
| 16–25 | Critical | Immediate attention and corrective action required. |

### 3.4 5×5 Risk Matrix

| Likelihood ↓ / Impact → | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| 5 – Almost Certain | 5 M | 10 H | 15 H | 20 C | 25 C |
| 4 – Likely | 4 L | 8 M | 12 H | 16 C | 20 C |
| 3 – Possible | 3 L | 6 M | 9 M | 12 H | 15 H |
| 2 – Unlikely | 2 L | 4 L | 6 M | 8 M | 10 H |
| 1 – Rare | 1 L | 2 L | 3 L | 4 L | 5 M |

**Legend:** L = Low, M = Medium, H = High, C = Critical.

## 4. Threat and Vulnerability Analysis

The following table identifies potential threats affecting the EMS and explains their risk ratings.

| ID | Asset and Threat Scenario | L | I | Score | Rating and Action |
|---|---|---:|---:|---:|---|
| R01 | Employee records – Unauthorized access to employee personal information. | 3 | 5 | 15 | High – Maintain server-side access restrictions. |
| R02 | System accounts – Compromised administrator account could expose or modify system information. | 3 | 5 | 15 | High – Strengthen account security. |
| R03 | RLS policies and directory access – Incorrect database permissions or directory-view configuration could expose employee information. | 3 | 5 | 15 | High – Review and test database policies and view permissions. |
| R04 | API keys and secrets – Exposure of privileged credentials could compromise backend resources. | 2 | 5 | 10 | High – Protect and restrict secret access. |
| R05 | Edge Functions – Missing or incorrect authorization checks could permit unauthorized privileged employee operations. | 3 | 5 | 15 | High – Enforce server-side authorization for every operation. |
| R06 | Account setup links – Unauthorized use of an invitation or setup link. | 3 | 4 | 12 | High – Protect links and verify expiration behavior. |
| R07 | Employee forms – Invalid or unexpected input could cause incorrect records or application errors. | 3 | 4 | 12 | High – Strengthen input validation. |
| R08 | Supabase REST API – Excessive requests could affect application availability. | 3 | 3 | 9 | Medium – Monitor usage and consider rate limiting. |
| R09 | Database backup and recovery – Data loss may become permanent if no usable backup is available. | 3 | 4 | 12 | High – Establish and test a backup procedure. |
| R10 | Role-based access – Unauthorized changes to user roles could grant administrative privileges. | 3 | 5 | 15 | High – Restrict and verify role-management operations. |
| R11 | Phone information – Failure of encryption or decryption processes could expose or make phone records unavailable. | 2 | 4 | 8 | Medium – Verify encryption and recovery procedures. |
| R12 | Application hosting – Hosting downtime could prevent authorized users from accessing the EMS. | 3 | 3 | 9 | Medium – Monitor availability and maintain deployment procedures. |

## 5. Justification and Risk Prioritization

The likelihood and impact ratings were selected based on the system's architecture, the sensitivity of its information, the security controls implemented, and the possible consequences of each threat.

### 5.1 High-Risk Scenarios

**R01 – Unauthorized Employee Data Access (15 – High)**

Employee information includes personal details, email addresses, and phone numbers. Unauthorized access could expose private information.

The EMS now applies role-based employee access restrictions. Regular Users can view employee names and cannot access email and phone information through the employee-management interface. Administrators retain access to the complete employee information.

The likelihood remains 3 because permission misconfiguration or compromised accounts are still possible. The impact remains 5 because a privacy breach could seriously affect employees.

**R02 – Compromised Administrator Account (15 – High)**

An administrator has access to important system operations. If an administrator account is compromised, an attacker could potentially access or modify employee information and user permissions.

The likelihood is 3 because account compromise is possible, while the impact is 5 because administrative control could be lost.

**R03 – Incorrect RLS Policies and Directory Permissions (15 – High)**

Row Level Security protects database records according to configured permissions. Incorrect policies or directory-view permissions could expose information to unauthorized users.

The EMS uses an employee directory view to provide Regular Users with permitted employee information without exposing email and phone fields.

Because the Edge Function uses privileged database access, its authorization checks and the permissions of the directory view must also be properly maintained. The likelihood is 3 because configuration mistakes are possible, while the impact is 5 because database access restrictions are essential to protecting employee information.

**R04 – Exposed API Keys and Secrets (10 – High)**

Privileged credentials must remain protected. Exposure of a service-role key could allow unauthorized privileged operations.

The likelihood is 2 because the key is intended to remain server-side, while the impact is 5 because misuse could seriously compromise the database.

**R05 – Edge Function Misuse (15 – High)**

The employee-management Edge Function performs privileged database operations. Weak authorization checks could allow unauthorized users to access sensitive information, modify employee records, or perform administrative operations.

The updated implementation verifies the authenticated caller and checks the user's administrator role before allowing restricted operations.

Regular Users are restricted to employee-name operations, while Administrators can perform complete employee-management operations.

The likelihood remains 3 because implementation and configuration errors are possible, while the impact is 5 because unauthorized privileged operations could compromise employee information.

**R06 – Account Setup Link Misuse (12 – High)**

Account setup links are used when inviting new users. If a link is improperly shared or accessed by an unintended person, an unauthorized account could potentially be established.

The likelihood is 3 and the impact is 4 because the incident could compromise an individual account.

**R07 – Invalid Employee Form Inputs (12 – High)**

Incorrect or unexpected input may result in inaccurate employee records or application errors.

The EMS implements employee form validation. Additional verification of all backend validation rules and input edge cases is still necessary.

The likelihood is 3 because users may accidentally submit invalid information. The impact is 4 because incorrect records could affect employee management and data reliability.

**R09 – Database Recovery Failure (12 – High)**

Data loss caused by accidental deletion, system failure, or other incidents could affect business operations.

The likelihood is 3 because such incidents are possible. The impact is 4 because missing employee records may be difficult to reconstruct.

**R10 – Unauthorized Role Changes (15 – High)**

An unauthorized role change could grant an ordinary user administrative privileges.

The EMS uses administrator verification for restricted user-management operations. Role changes must remain restricted to authorized administrators and must be tested to ensure that Regular Users cannot grant themselves administrative access.

The likelihood is 3 because permission or application errors are possible. The impact is 5 because the affected account could gain access to sensitive system operations.

### 5.2 Medium-Risk Scenarios

**R08 – Excessive API Requests (9 – Medium)**

Excessive requests could reduce application performance or availability. The likelihood is 3 because high request volumes can occur, while the impact is 3 because the main consequence is service disruption.

**R11 – Phone Encryption or Decryption Failure (8 – Medium)**

Encryption problems could prevent authorized administrators from retrieving phone information or could result in improper data protection.

The EMS implements AES-GCM phone encryption through Supabase Edge Functions. The likelihood is 2 because encryption has been implemented, while the impact is 4 because phone information is sensitive.

**R12 – Application Hosting Downtime (9 – Medium)**

Hosting interruptions could prevent employees and administrators from accessing the application. The likelihood is 3 because service interruptions are possible, while the impact is 3 because the system may become temporarily unavailable.

## 6. Existing Security Controls

The following controls have been implemented or reviewed in the EMS project.

| Security Control | Implementation or Verification |
|---|---|
| Authentication | Supabase authentication is implemented for login and session management. |
| Protected Routes | Protected application routes are implemented. |
| Role-Based Access | Administrator and Regular User roles are supported. |
| Employee Data Restrictions | Regular Users are restricted to employee names, while Administrators can access complete employee information. |
| Employee Creation | Both roles can create employee records, subject to their respective field permissions. |
| Employee Updates | Regular Users can update employee names only. Administrators can update complete employee records. |
| Employee Deletion | Restricted to Administrators. |
| Email and Phone Privacy | Email and phone fields are hidden from Regular Users through the employee-management interface and restricted by the backend operation. |
| Row Level Security | RLS is enabled on both `ems-employees` and `ems-users`. |
| Admin Verification | The `is_current_user_admin()` database function checks the authenticated user's administrator status. |
| Edge Function Authorization | The employee-management function verifies the authenticated caller and checks administrator permissions before restricted operations. |
| Phone Encryption | Phone encryption and decryption are implemented using AES-GCM through Supabase Edge Functions. |
| Environment Variables | Application configuration uses environment variables. |
| Account Setup | Supabase invitation links are generated with a redirect to the account setup route. |
| Input Validation | Employee form validation is implemented, with additional backend and edge-case verification still required. |

### 6.1 Role-Based Employee Permissions

The EMS implements different employee-management permissions for Administrators and Regular Users.

| Feature | Administrator | Regular User |
|---|---|---|
| View employee names | Allowed | Allowed |
| View employee email | Allowed | Restricted |
| View employee phone | Allowed | Restricted |
| Add employee | Allowed | Allowed (names only) |
| Edit employee names | Allowed | Allowed |
| Edit employee email and phone | Allowed | Restricted |
| Delete employee | Allowed | Not allowed |

The restrictions are enforced through the employee-management Supabase Edge Function.

The frontend also adjusts the available fields and actions according to the authenticated user's role. However, frontend restrictions are not treated as the only security mechanism.

### 6.2 Database Security Verification

The following findings were confirmed during the assessment:

1. RLS is enabled on both main database tables.
2. Employee-table policies restrict direct access to administrators.
3. User-account policies allow users to read their own account and administrators to manage user records.
4. The `is_current_user_admin()` function uses `SECURITY DEFINER`, is owned by `postgres`, and has an empty search path with a fully qualified table reference.
5. The function's execute permissions were verified for `postgres` and `authenticated`.
6. The `ems_employee_directory` view provides the permitted employee-name fields without exposing email and phone columns.
7. The employee-management Edge Function uses privileged database access and therefore performs its own caller authentication and role checks.

Because privileged service-role access bypasses normal RLS enforcement, server-side authorization within the Edge Function is essential.

Direct database access and directory-view permissions should continue to be tested using separate Administrator and Regular User accounts.

### 6.3 Encryption Verification

Phone encryption is implemented using Supabase Edge Functions and AES-GCM encryption.

A previous database verification reported six encrypted records, six placeholders, and zero unencrypted records among the checked records.

The encryption key must remain protected in the backend environment and must never be exposed through frontend code or public repositories.

### 6.4 Account Setup Verification

The user-management function generates invitation links and redirects users to the `/setup-account` route.

The configured Supabase Email OTP expiration setting was found to be 3,600 seconds (one hour). Runtime testing of invitation expiration and link reuse should still be completed.

### 6.5 Backup and Recovery Limitations

Automated Supabase backups require a paid subscription under the project's current plan.

A complete backup and restoration procedure has not yet been verified. Manual database exports and a documented recovery procedure are recommended to reduce the risk of permanent data loss.

## 7. Recommended Risk Mitigation Strategies

| Risk ID | Recommended Mitigation |
|---|---|
| R01 | Maintain strict RLS policies, employee directory restrictions, and server-side authorization for sensitive employee information. |
| R02 | Use strong passwords, secure sessions, and additional authentication protections where available. |
| R03 | Regularly review RLS policies, directory-view permissions, and Edge Function access. Test using separate Administrator and Regular User accounts. |
| R04 | Store privileged keys only in secure backend secrets and never expose them in frontend code or GitHub. |
| R05 | Require server-side authentication and administrator authorization for every restricted operation. Validate permissions for listing, creating, updating, and deleting employee records. |
| R06 | Protect invitation links, configure appropriate expiration, and test link reuse behavior. |
| R07 | Validate required fields, email formats, and Philippine mobile numbers on both the frontend and backend. |
| R08 | Monitor API usage and implement appropriate request limits or rate-limiting protections. |
| R09 | Establish periodic database exports, secure backup storage, and test restoration procedures. |
| R10 | Restrict role changes to administrators, prevent self-role changes, and maintain at least one administrator account. |
| R11 | Protect encryption keys, handle encryption errors safely, and verify encrypted records during testing. |
| R12 | Monitor hosting availability and maintain deployment and recovery documentation. |

## 8. Risk Treatment and Action Priorities

The EMS should address risks according to their severity.

1. **High risks:** Prioritize unauthorized access, administrator compromise, database permissions, privileged functions, invitation misuse, invalid input, recovery planning, and role changes.
2. **Medium risks:** Monitor API usage, encryption reliability, and application availability.
3. **Low risks:** Continue routine monitoring and maintain existing security practices.

Critical risks, if identified during future assessments, must receive immediate attention.

## 9. Limitations of the Assessment

This assessment is based on the current application implementation, database configuration reviewed during development, and the security features identified in the project.

Some controls still require additional testing, including:

- Successful Regular User employee creation using names only.
- Regular User access to employee names without access to email and phone.
- Regular User employee-name updates.
- Rejection of Regular User deletion requests by the Edge Function.
- Administrator access to complete employee information and CRUD operations.
- Direct database access using a separate Regular User account.
- Complete employee form validation, including phone number edge cases.
- Invitation expiration and link reuse behavior.
- Successful database backup restoration.
- Production deployment security and availability.
- Complete runtime verification of user-role changes.

Risk ratings may change as additional testing is completed or new system features are introduced.

## 10. Conclusion

The Qualitative Risk Assessment Plan identifies the major security risks affecting the Employee Management System and provides recommendations to reduce their potential impact.

The EMS now implements role-based employee permissions, server-side authorization through Supabase Edge Functions, restricted access to employee personal information, and AES-GCM phone encryption.

Administrators retain full employee-management permissions, while Regular Users are limited to viewing, adding, and updating employee names. Access to employee email and phone information, as well as employee deletion, is restricted to Administrators.

The most important security priorities remain protecting employee information, securing administrator accounts, maintaining proper database permissions, protecting encryption keys, and preventing unauthorized role changes.

By implementing, testing, and regularly reviewing the recommended security controls, the EMS can improve the confidentiality, integrity, and availability of its information.

This assessment also provides a foundation for future security improvements and helps ensure that the system remains reliable and protected as it develops.