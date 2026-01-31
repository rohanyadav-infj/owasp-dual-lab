
 🔐 OWASP Dual Lab (RED vs BLUE)

 Intentionally Vulnerable vs Secure Web Application

 Mapped to OWASP Top 10 (2021 & 2025)

---

 📌 Project Overview

OWASP Dual Lab is a hands-on cybersecurity project consisting of two parallel applications:

 🔴 RED App: An intentionally vulnerable Node.js web application designed to demonstrate real-world attacks.
 🟦 BLUE App: A secure mirror of the RED app that remediates the same vulnerabilities using defensive security practices.

The goal of this project is to simulate a realistic Red Team → Blue Team workflow:

1. Build vulnerable systems
2. Exploit them manually
3. Identify root causes
4. Implement secure architecture
5. Re-test the same attacks to validate defenses

This project focuses on understanding vulnerabilities deeply, not just running tools.

---

 🏗 Architecture

```
owasp-dual-lab/
│
├── red-app/      → Vulnerable application (attack lab)
├── blue-app/     → Secure application (defensive mirror)
├── docs/         → Screenshots & notes (optional)
└── README.md
```

Both apps use:

 Node.js + Express
 MySQL (primary user store)
 MongoDB (RED app only, for NoSQL injection demo)
 Simple HTML / EJS + Bootstrap

RED and BLUE share the same conceptual routes and UI, but differ completely in implementation.

---

 🔴 RED App (Vulnerable Lab)

The RED app is deliberately insecure and demonstrates multiple OWASP Top 10 vulnerabilities.

 Implemented Attacks

 ✅ SQL Injection (MySQL)

Payload example:

```
' OR 1=1 --
```

Result: Authentication bypass.

---

 ✅ NoSQL Injection (MongoDB)

Payload:

```
{"$ne":null}
```

Result: Login bypass via attacker-controlled Mongo queries.

---

 ✅ Broken Authentication

Achieved through SQL + NoSQL injection.

---

 ✅ Broken Access Control (IDOR)

Endpoint:

```
/auth/profile?id=2
```

Result: Arbitrary user data exposure.

---

 ✅ Server-Side Request Forgery (SSRF)

Payload example:

```
http://127.0.0.1:3000/auth/profile?id=1
```

Result: Server accesses internal endpoints and leaks admin data.

---

 ✅ Cryptographic Failures

 Plaintext password storage
 Weak token generation
 No hashing or encryption

---

 ✅ Security Misconfiguration

 Database error leakage
 Weak sessions
 Stack traces exposed

---

 ✅ Logging & Monitoring Failure

 Failed logins not recorded
 No alerts or audit trail

---

 ✅ Insecure Design

 Unlimited login attempts
 No brute-force protection

---

 OWASP Coverage (RED)

 A01 Broken Access Control
 A02 Cryptographic Failures
 A03 Injection
 A04 Insecure Design
 A05 Security Misconfiguration
 A07 Authentication Failures
 A09 Logging & Monitoring Failures
 A10 SSRF

---

 🟦 BLUE App (Secure Mirror)

The BLUE app eliminates vulnerabilities through secure-by-design architecture, not just patches.

It uses a separate database (`owasp_secure`) to simulate production isolation.

 Defensive Controls Implemented

 🔐 Injection Prevention

 Prepared SQL statements
 No JSON parsing of user input
 MongoDB removed from auth flow

---

 🔐 Secure Authentication

 bcrypt password hashing
 Hash comparison on login

---

 🔐 Broken Access Control Mitigation

 Vulnerable profile endpoint removed entirely
 Attack surface eliminated instead of patched

---

 🔐 SSRF Protection

 Internal IPs (`localhost`, `127.0.0.1`) explicitly blocked

---

 🔐 Cryptographic Hardening

 bcrypt hashes
 Extended DB schema
 Secrets moved to environment variables

---

 🔐 Insecure Design Fixes

 Rate limiting on login endpoints
 Secure HTTP headers via Helmet

---

 🔐 Security Misconfiguration Remediation

 Generic error messages
 No DB error leakage
 HTTP-only session cookies

---

 OWASP Coverage (BLUE)

 A01 Broken Access Control (endpoint removal)
 A02 Security Misconfiguration
 A04 Cryptographic Failures
 A05 Injection
 A06 Insecure Design
 A07 Authentication Failures
 A09 Logging & Alerting Failures
 A10 Mishandling Exceptional Conditions / SSRF

---

 🔄 Validation Strategy

Every RED attack was replayed against BLUE:

| Attack              | RED | BLUE |
| ------------------- | --- | ---- |
| SQL Injection       | ✅   | ❌    |
| NoSQL Injection     | ✅   | ❌    |
| Auth Bypass         | ✅   | ❌    |
| SSRF                | ✅   | ❌    |
| Plaintext Passwords | ✅   | ❌    |
| IDOR                | ✅   | ❌    |
| Brute Force         | ✅   | ❌    |
| Error Leakage       | ✅   | ❌    |

BLUE successfully blocked all attacks.

---

 🛠 Setup Instructions

 Requirements

 Node.js
 MySQL
 MongoDB (for RED only)

---

 MySQL Databases

Create RED database:

```sql
CREATE DATABASE owasp;
```

Create BLUE database:

```sql
CREATE DATABASE owasp_secure;
```

BLUE users table:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(255),
  role VARCHAR(20)
);
```

---

 Run RED App

```bash
cd red-app
npm install
node app.js
```

Runs on:

```
http://localhost:3000
```

---

 Run BLUE App

```bash
cd blue-app
npm install
node app.js
```

Runs on:

```
http://localhost:4000
```

Create users via:

```
/crypto
```

Then login via:

```
/auth
```

---

 🎯 Key Learning Outcomes

This project demonstrates:

 Practical exploitation of OWASP Top 10
 Secure remediation using:

   prepared queries
   bcrypt
   rate limiting
   SSRF filtering
   secure headers
 Architectural security thinking
 Red Team → Blue Team workflow
 Attack validation through re-testing
