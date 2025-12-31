### Auth APIs

#### Register (Recruiter)
```json
{
  "name": "Jane Recruiter",
  "email": "jane@company.com",
  "password": "password123",
  "role": "RECRUITER"
}
```

#### Login
```json
{
  "email": "jane@company.com",
  "password": "password123"
}
```

### Job APIs

#### Create Job (Auth Header Required)
```json
{
  "title": "Software Engineer",
  "company": "Tech Corp",
  "location": "Remote",
  "description": "We are looking for a Java developer..."
}
```

### Application APIs

#### Apply (Auth Header Required - Candidate)
`POST /api/applications/candidate/apply/1`

#### Update Status (Auth Header Required - Recruiter)
`PUT /api/applications/recruiter/update-status/1?status=ACCEPTED`
