# Employee Management System

A role-based **Employee Management System (EMS)** developed using **React, TypeScript, Vite, Chakra UI v3, React Router, and Supabase**. The system provides employee record management, user account management, role-based access control, and encrypted storage of employee phone numbers.

---

## Group Members

| # | Name |
|---|---|
| 1 | Badilla, Princess Jev |
| 2 | Limpuasan, Mark Kenshane |
| 3 | Limpuasan, Tj |
| 4 | Maybanting, Lejay |
| 5 | Valmoria, Heinz Kenneth |

---

## Available Paths

| Path | Page / Behavior |
|---|---|
| `/login` | Login page for system users |
| `/dashboard` | Dashboard for authenticated users |
| `/employees` | Employee records management |
| `/users` | System Users management; administrators only |
| `/setup-account` | Account setup through an invitation link |
| `/` | Redirects to the appropriate application page |

---

## 1. Clone and Install

Clone the repository and install the project dependencies.

```bash
git clone <repository-url>
cd employee-management-system
npm install
```

Start the development server:

```bash
npm run dev
```

To create a production build:

```bash
npm run build
```

---

## 2. Set Up Supabase and Get Your API Keys

1. Create a project at [Supabase](https://supabase.com/).
2. Open **Project Settings → API**.
3. Copy the following credentials:
   - **Project URL** — used for `VITE_SUPABASE_URL`.
   - **Anon / Publishable Key** — used for `VITE_SUPABASE_ANON_KEY`.

> Never place the Supabase `service_role` key in the frontend application. It must only be used in a secure server-side environment, such as a Supabase Edge Function.

---

## 3. Configure `.env`

Create a `.env` file in the root directory of the project.

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Make sure `.env` is included in `.gitignore` and is never committed to GitHub.

---

## 4. Database Configuration

The system uses Supabase PostgreSQL as its database.

### `ems-employees` Table

Stores employee information.

| Column | Description |
|---|---|
| `id` | Unique employee identifier |
| `f_name` | Employee first name |
| `m_name` | Employee middle name |
| `l_name` | Employee last name |
| `ext_name` | Name extension, if applicable |
| `email` | Employee email address |
| `phone` | Employee phone number, stored in encrypted form |
| `created_at` | Date and time the record was created |

### `ems-users` Table

Stores application user profiles and their access roles.

| Column | Description |
|---|---|
| `id` | User ID associated with Supabase Authentication |
| `full_name` | Full name of the system user |
| `email` | User email address |
| `is_admin` | Determines whether the user has administrator privileges |
| `created_at` | Date and time the profile was created |

### Row Level Security (RLS)

Row Level Security is enabled on the database tables to restrict access based on the authenticated user's role.

The implemented database security includes:

- Administrators are authorized to manage employee records.
- Only administrators are authorized to manage system user profiles and roles.
- Regular users cannot grant themselves administrator privileges.
- Users can access their own account profile, while administrators can access user profiles for management.
- Database policies provide an additional security layer beyond frontend route restrictions.

The database policies must be configured in Supabase before using the application. Do not use unrestricted public policies such as `USING (true)` for employee or user records.

---

## 5. Supabase Edge Functions Configuration

The application uses Supabase Edge Functions for sensitive operations that should not be performed using privileged credentials in the browser.

### Required Server-Side Secrets

Configure the required secrets in the Supabase project:

| Secret | Purpose |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase public API key used by the function |
| `SUPABASE_SERVICE_ROLE_KEY` | Privileged server-side database operations |
| `APP_URL` | Application URL used when generating account setup links |

> Keep the service role key private. Never add it to the frontend `.env` file or expose it in client-side code.

### Deploy the User Management Function

The `user-management` Edge Function handles administrative user operations.

```bash
npx supabase functions deploy user-management
```

The function supports the following operations:

- Creating system user profiles.
- Generating account setup invitation links.
- Updating user access roles.
- Verifying that the requesting user is authenticated.
- Checking that the requesting user has administrator privileges.
- Preventing administrators from changing their own role through the role update operation.
- Preventing the removal of the last administrator.

### Phone Number Encryption

The application uses **AES-GCM encryption through Supabase Edge Functions** to protect employee phone numbers.

The encryption and decryption operations are handled outside the frontend application. The encryption key is kept server-side rather than being included in the browser bundle.

This protects stored phone numbers from being directly readable in the database.

---

## Tasks — Part 1: Technical Implementation

| Task | How it is done | Main Files / Components |
|---|---|---|
| **1. Setup Authentication** | Supabase Authentication is used for user login and session management. Protected application pages require an authenticated session. | Supabase client and authentication-related components |
| **2. Role-Based Access** | The system distinguishes between Administrator and Employee roles. Administrator-only pages and operations are protected by application checks and database policies. | `src/pages/Users.tsx`, `src/hooks/useUsers.ts`, database RLS policies |
| **3. Encrypt `phone` Field** | AES-GCM encryption and decryption are handled through Supabase Edge Functions instead of exposing encryption keys in frontend code. | Supabase phone-encryption Edge Function |
| **4. Employee Form Input Validation** | Employee form inputs are checked before submission, including required information and email and phone formats. | Employee form components and validation logic |
| **5. System User Management** | Administrators can create system users and generate account setup links. | `src/hooks/useUsers.ts`, `supabase/functions/user-management/index.ts` |
| **6. Edit User Role** | Administrators can update a system user's role through the Edit Role dialog. The Edge Function validates the administrator's permission before applying the change. | `src/components/dialogs/EditUserRoleDialog.tsx`, `src/components/Users/UserTable.tsx`, `src/pages/Users.tsx` |
| **7. Database Security** | RLS policies restrict database operations according to the authenticated user's permissions. | Supabase PostgreSQL policies |

### Main Application Features

- Employee record management.
- Employee information forms.
- Administrator and Employee account roles.
- System Users page for administrators.
- Add User functionality.
- Edit User Role functionality.
- Account setup invitation links.
- Supabase authentication and session handling.
- Server-side phone number encryption and decryption.
- Database access restrictions through RLS.

---
## Live Demo

**Live URL:** https://employee-management-system-zdxw.onrender.com/

### Demo Accounts

For demonstration and testing purposes, two account roles are available:

- **Administrator Account** – Full access to system management features.
- **Regular User Account** – Access to standard employee features.

## Admin Account
Email:markkenshane@company.com

Password: markkenshane

## Regular User
Email: mark@company.com

Password: mark2005

---
## Tasks — Part 2: Qualitative Risk Assessment Plan

The complete risk assessment is documented in **[RISK_ASSESSMENT.md](RISK_ASSESSMENT.md)**.

It covers:

- Context and system asset identification.
- Threat and vulnerability analysis.
- A 5×5 Likelihood–Impact risk matrix.
- Risk scoring and prioritization.
- Existing security controls.
- Residual risks and mitigation strategies.
- Justification of risk ratings and recommended actions.

**No custom columns were added to `ems-employees`.**

### Risk Rating and Action Thresholds

| Risk Score | Rating | Recommended Action |
|---|---|---|
| 1–4 | Low | Accept and monitor |
| 5–9 | Medium | Monitor and improve controls |
| 10–15 | High | Prioritize mitigation |
| 16–25 | Critical | Address immediately |

### Risk Assessment Summary

| Asset & Threat Scenario | Likelihood | Impact | Score | Rating & Action |
|---|---:|---:|---:|---|
| R01 — Unauthorized access to employee information | 3 | 5 | 15 | High — Strengthen access restrictions |
| R02 — Compromised administrator account | 3 | 5 | 15 | High — Protect administrator accounts |
| R03 — Incorrect database RLS policies | 3 | 5 | 15 | High — Review and test database policies |
| R04 — Exposure of server-side secrets | 2 | 5 | 10 | High — Secure environment secrets |
| R05 — Misuse of privileged Edge Functions | 3 | 5 | 15 | High — Validate authorization server-side |
| R06 — Misuse of account setup links | 3 | 4 | 12 | High — Review invitation expiration and access |
| R07 — Invalid or unexpected form input | 3 | 4 | 12 | High — Strengthen input validation |
| R08 — Excessive API requests | 3 | 3 | 9 | Medium — Monitor usage and requests |
| R09 — Database recovery failure | 3 | 4 | 12 | High — Establish a backup and recovery procedure |
| R10 — Unauthorized user role modification | 3 | 5 | 15 | High — Restrict role updates to administrators |
| R11 — Phone encryption or decryption failure | 2 | 4 | 8 | Medium — Verify encryption operations |
| R12 — Application hosting downtime | 3 | 3 | 9 | Medium — Monitor deployment availability |

The scores represent the identified risks and should be reviewed as the system's security controls and deployment environment change. See `RISK_ASSESSMENT.md` for the detailed explanations and mitigation plan.

---

## Testing

The following checks reflect the progress confirmed during development. Items not yet fully verified are identified accordingly.

| Check | Result |
|---|---|
| `npm run build` | Passed |
| Administrator dashboard | Manually tested |
| Supabase connection | Configured |
| Employee data encryption | Encryption implementation and database records checked |
| User Management Edge Function | Deployed; runtime verification should be confirmed |
| Edit User Role | Implemented; final successful runtime test should be confirmed |
| Employee phone validation edge cases | Additional verification required |
| Production deployment | Not yet confirmed |

### Security and Functionality Checks

The development process included:

- Checking database access restrictions.
- Configuring RLS policies for employee and user tables.
- Verifying phone encryption implementation.
- Protecting privileged operations through Supabase Edge Functions.
- Checking administrator authorization before user management operations.
- Preventing an administrator from removing their own administrator role through the role update operation.
- Building the application to check for compilation errors.

**Note:** A successful production build does not automatically confirm that every application feature, database policy, or Edge Function works correctly at runtime. Complete the remaining manual checks before considering the system fully verified.

---

## Deploy on Render (Static Site)

1. Open [Render](https://render.com/).
2. Select **New + → Static Site**.
3. Connect your GitHub repository.
4. Configure the build settings:

| Setting | Value |
|---|---|
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |

5. Under **Environment**, add:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

6. Deploy the static site.

### Add Redirect / Rewrite Rule

Because the application uses React Router, configure a rewrite rule for direct page access and refreshes.

Under **Manage → Redirects/Rewrites**, add:

| Setting | Value |
|---|---|
| Source | `/*` |
| Destination | `/index.html` |
| Action | `Rewrite` |

Save the rule after configuring it.

---

## Push to Your Own GitHub Account

To publish the project to your own GitHub repository:

1. Create a repository on [GitHub](https://github.com/new).
2. Open the project folder in VS Code.
3. Open the integrated terminal.
4. Check the configured remote:

```bash
git remote -v
```

5. Add or update your repository remote as needed:

```bash
git remote add origin https://github.com/<your-username>/<your-repository>.git
```

6. Commit and push your changes:

```bash
git add .
git commit -m "Complete Employee Management System"
git push -u origin main
```

If your current working branch is not `main`, push the correct branch name instead.

Before pushing, make sure that `.env` and other private credentials are not included in the commit.

---

## Project Objective

The Employee Management System aims to provide a centralized platform for managing employee information and system users while applying authentication, role-based authorization, database security, and encryption to protect sensitive employee data.