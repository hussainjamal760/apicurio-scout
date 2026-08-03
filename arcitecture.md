# 1. Final Architecture

```text
┌──────────────────────────────────────────────┐
│                  FRONTEND                    │
│              React + Tailwind                │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ Contribution Type                      │  │
│  │ ○ Issue     ○ Pull Request             │  │
│  │                                        │  │
│  │ Title                                  │  │
│  │ [____________________________]         │  │
│  │                                        │  │
│  │ Description                            │  │
│  │ [____________________________]         │  │
│  │ [____________________________]         │  │
│  │                                        │  │
│  │ [ Check for Duplicate Work ]           │  │
│  └────────────────────────────────────────┘  │
└──────────────────┬───────────────────────────┘
                   │ POST /api/analyze
                   ▼
┌──────────────────────────────────────────────┐
│                  BACKEND                     │
│             Node.js + Express                │
│                                              │
│  1. Validate input                           │
│  2. Fetch recent Apicurio work               │
│  3. Filter likely candidates                 │
│  4. Send top candidates to Groq              │
│  5. Return structured report                 │
└──────────────┬───────────────────────────────┘
               │
       ┌───────┴────────┐
       ▼                ▼
┌──────────────┐  ┌────────────────┐
│ GitHub API   │  │   Groq API     │
│              │  │                │
│ Apicurio     │  │ Semantic       │
│ Issues       │  │ Comparison     │
│ + PRs        │  │ + Report       │
└──────────────┘  └────────────────┘
```

# 2. Exact User Flow

```text
User opens tool
       ↓
Selects:
Issue OR Pull Request
       ↓
Enters title
       ↓
Pastes description
       ↓
Clicks:
“Check for Related Work”
       ↓
Frontend calls backend
       ↓
Backend searches Apicurio GitHub
       ↓
Recent open Issues + PRs collected
       ↓
Top relevant candidates selected
       ↓
Groq compares proposed work
       ↓
Report displayed
```

# 3. Recommended Tech Stack

Since tum aaj raat complete karna chahte ho:

| Layer          | Technology                       |
| -------------- | -------------------------------- |
| Frontend       | React + Vite                     |
| Styling        | Tailwind CSS                     |
| Backend        | Node.js + Express                |
| GitHub data    | GitHub REST/Search API           |
| AI             | Groq API                         |
| Database       | **None for MVP**                 |
| Authentication | **None**                         |
| Deployment     | Vercel + Render, or one platform |
| State          | React `useState`                 |

**MongoDB mat lagana.** Is MVP mein database ki zaroorat nahi. Har analysis request par recent GitHub data fetch kar lo. Dataset chhota hai.

# 4. GitHub Data Strategy

Apicurio repository fixed hogi:

```text
Apicurio/apicurio-registry
```

User repo select nahi karega. Is se UI simple rahegi aur GitHub query controlled rahegi.

Search scope:

```text
✓ Open issues
✓ Open pull requests
✓ Updated during the last 30 days
✓ Only Apicurio Registry repository
```

Important:

> `created_at` nahi — **`updated_at`** use karna.

Reason:

Agar issue 5 months purani hai, lekin 2 din pehle us par discussion hui, to woh relevant ho sakti hai.

## GitHub queries

Issues:

```text
repo:Apicurio/apicurio-registry
is:issue
is:open
updated:>=DATE
```

PRs:

```text
repo:Apicurio/apicurio-registry
is:pr
is:open
updated:>=DATE
```

Backend dynamically 30 days pehle ki date calculate karega:

```js
const thirtyDaysAgo = new Date();

thirtyDaysAgo.setDate(
  thirtyDaysAgo.getDate() - 30
);

const date = thirtyDaysAgo
  .toISOString()
  .split("T")[0];
```

# 5. Candidate Selection

Yahan sabse important optimization hai:

**Groq ko saare issues aur PRs mat bhejna.**

Pehle backend relevant candidates filter kare.

Simple MVP algorithm:

```text
User title + description
          ↓
Convert to lowercase
          ↓
Extract meaningful words
          ↓
Compare words with GitHub titles/bodies
          ↓
Assign overlap score
          ↓
Sort descending
          ↓
Select top 8 candidates
          ↓
Send only top 8 to Groq
```

Example:

User input:

```text
Title:
Fix group ownership authorization

Description:
Prevent unauthorized users from transferring
ownership during group updates.
```

Candidate ranking:

```text
1. PR #9153 — score: 82
2. Issue #9128 — score: 56
3. PR #9001 — score: 29
```

Sirf top 5–8 Groq ko bhejne hain.

## Simple keyword scoring

AI agent ko ye utility banane bolo:

```js
function calculateKeywordScore(
  proposal,
  candidate
) {
  // Normalize text
  // Remove common words
  // Extract unique keywords
  // Count shared keywords
  // Return normalized score
}
```

Abhi embeddings mat add karo. Groq semantic reasoning already karega.

# 6. Groq ka Actual Role

Groq ka kaam GitHub data search karna nahi.

Groq sirf ye decide kare:

> Proposed contribution aur selected existing work mein meaningful overlap hai ya nahi?

Input:

```text
PROPOSED CONTRIBUTION

Type:
Pull Request

Title:
Fix group ownership authorization

Description:
Prevent unauthorized users from transferring
ownership during group updates.


POTENTIALLY RELATED WORK

PR #9153

Title:
Add ownership authorization for group updates

Description:
...


Issue #9128

Title:
Improve group authorization

Description:
...
```

Groq output strict JSON de:

```json
{
  "classification": "LIKELY_DUPLICATE",
  "confidence": 91,
  "summary": "The proposed work addresses the same authorization gap as PR #9153.",
  "overlap": [
    "Group ownership validation",
    "Unauthorized ownership transfer"
  ],
  "differences": [
    "PR #9153 also covers updateGroupById",
    "PR #9153 includes additional tests"
  ],
  "recommendation": "Review PR #9153 before starting implementation.",
  "matchedItems": [
    {
      "number": 9153,
      "type": "pull_request",
      "relevance": "high"
    }
  ]
}
```

# 7. Classification System

Sirf 4 statuses rakho:

| Status                   | Meaning                                                   |
| ------------------------ | --------------------------------------------------------- |
| `LIKELY_DUPLICATE`       | Existing work same problem solve kar rahi hai             |
| `STRONGLY_RELATED`       | Significant overlap hai, but scope different ho sakta hai |
| `POSSIBLY_RELATED`       | Some similarity, manual review needed                     |
| `NO_SIGNIFICANT_OVERLAP` | Strong related work nahi mili                             |

UI labels:

```text
🔴 Likely Duplicate

🟠 Strongly Related

🟡 Possibly Related

🟢 No Significant Overlap
```

Lekin wording careful rakho:

> **AI analysis suggests likely overlap. This is not a maintainer decision.**

Tool ko “judge” nahi, **contribution assistant** banao.

# 8. API Contract

Frontend request:

```json
{
  "type": "pull_request",
  "title": "Fix group ownership authorization",
  "description": "Prevent unauthorized users from transferring ownership."
}
```

Backend endpoint:

```text
POST /api/analyze
```

Backend response:

```json
{
  "success": true,
  "searchScope": {
    "repository": "Apicurio/apicurio-registry",
    "timeRange": "Last 30 days",
    "issuesChecked": 42,
    "pullRequestsChecked": 18
  },
  "report": {
    "classification": "LIKELY_DUPLICATE",
    "confidence": 91,
    "summary": "The proposed work overlaps with PR #9153.",
    "overlap": [
      "Ownership authorization",
      "Group update flow"
    ],
    "differences": [
      "Existing PR has broader coverage"
    ],
    "recommendation": "Review PR #9153 before starting work."
  },
  "matches": [
    {
      "number": 9153,
      "type": "pull_request",
      "title": "Add ownership authorization",
      "url": "https://github.com/Apicurio/apicurio-registry/pull/9153",
      "score": 91
    }
  ]
}
```

# 9. Frontend Pages

Aaj raat ke MVP mein sirf **one-page app** banao.

```text
Navbar
│
├── Logo
│   “Apicurio Contribution Scout”
│
├── Hero
│   “Check for related work before you contribute.”
│
├── Analysis Form
│   ├── Issue / PR toggle
│   ├── Title
│   ├── Description
│   └── Analyze button
│
├── Loading State
│   “Searching recent Apicurio work…”
│
├── Report Card
│   ├── Classification
│   ├── Confidence
│   ├── Summary
│   ├── Overlap
│   ├── Differences
│   └── Recommendation
│
├── Related Contributions
│   ├── PR #9153
│   ├── Issue #9128
│   └── GitHub links
│
└── Disclaimer
```

# 10. Folder Structure

```text
apicurio-contribution-scout/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ContributionForm.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   ├── AnalysisReport.jsx
│   │   │   ├── MatchCard.jsx
│   │   │   └── SearchScope.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   └── analysisRoutes.js
│   │   │
│   │   ├── services/
│   │   │   ├── githubService.js
│   │   │   ├── candidateService.js
│   │   │   └── groqService.js
│   │   │
│   │   ├── utils/
│   │   │   └── keywordMatcher.js
│   │   │
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
└── README.md
```

# 11. AI Agents ko Kaam Kaise Divide Karna Hai

Ek hi agent ko poora project mat de dena. Is se messy code aa sakta hai.

### Agent 1 — Backend

Prompt:

```text
Build an Express backend for an Apicurio contribution
similarity checker.

Requirements:
- POST /api/analyze
- Accept contribution type, title, and description
- Search only Apicurio/apicurio-registry
- Fetch open issues and open pull requests updated
  in the last 30 days
- Rank candidates using keyword overlap
- Send only the top 8 candidates to Groq
- Require strict structured JSON from Groq
- Validate all input
- Add error handling
- Never expose server environment variables
- Keep services modular
```

### Agent 2 — Frontend

```text
Build a polished one-page React + Tailwind application
called “Apicurio Contribution Scout”.

The user should:
- Select Issue or Pull Request
- Enter a title
- Enter a description
- Click “Check for Related Work”

Display:
- Loading state
- Classification
- Confidence
- Summary
- Overlap
- Differences
- Recommendation
- Related GitHub contributions

Use a clean developer-tool aesthetic.
Do not add authentication or unnecessary pages.
```

### Agent 3 — Integration + QA

```text
Review the complete application as a senior full-stack
engineer.

Check:
- Frontend and backend API contracts match
- GitHub pagination works
- Empty GitHub results work
- Groq invalid JSON is handled
- Missing title/description is handled
- API keys are never exposed
- Loading and error states work
- GitHub links are correct
- No unnecessary dependencies exist

Fix all issues without changing the MVP scope.
```

# 12. Aaj Raat ka Build Order

Is order mein kaam karna:

1. **Project setup** — 15 min
2. **GitHub service** — 30 min
3. **Candidate ranking** — 20 min
4. **Groq integration** — 30 min
5. **Backend test** — 20 min
6. **Frontend form** — 30 min
7. **Report UI** — 30 min
8. **Integration** — 20 min
9. **Test with your real PR case** — 20 min
10. **README + screenshots** — 20 min

Target: roughly **3–4 focused hours**.

# 13. Important Security Decision

Tumne pehle kaha user apni Groq API key set karega. Aaj ke MVP ke liye main isko simplify karunga:

### Best MVP

```text
Your backend:
GROQ_API_KEY=your_key
```

User se Groq key mat lo.

Reason:

* UI simple rahegi
* User trust issue kam hoga
* Key handling complexity nahi hogi
* Demo easy hoga

Agar BYOK zaroor rakhna hai:

* Key frontend local state mein lo
* Backend request ke through use karo
* Database mein save mat karo
* Logs mein kabhi print mat karo
* Request complete hote hi discard kar do

Lekin aaj raat ke MVP mein **server-side key better hai**.

# Final MVP Definition

Aaj raat ke end tak tumhare paas ye hona chahiye:

> **Apicurio Contribution Scout**
> A lightweight AI-assisted tool that checks a proposed Apicurio issue or pull request against open repository work updated in the last 30 days and surfaces potentially overlapping contributions.

Core pipeline:

```text
Title + Description
        ↓
GitHub Search API
        ↓
Recent Apicurio Issues + PRs
        ↓
Top 8 Keyword Matches
        ↓
Groq Semantic Analysis
        ↓
Likely Duplicate / Related / No Overlap
        ↓
Clear Report + GitHub Links
```
