exports.prompts = {
  contentHelper: ({ mode, details }) => `
You are a placement assistant. Task: ${mode}.
Input: ${details}

If mode is "resume_bullet", output 3-5 strong, quantified resume bullets.
If mode is "hr_email", draft a short, respectful email to HR with a subject line.`,
  companyPrep: ({ company }) => `
Give an actionable prep guide for interviews at ${company}.
Include: difficulty, common rounds, repeated topics, sample Qs, tips.`,
  jobReco: ({ interests, skills, cgpa }) => `
Recommend 3-5 job roles and why, based on:
Interests: ${interests}
Skills: ${skills}
CGPA: ${cgpa}
Also suggest 2 courses/certs and 1 mini-project per role.`,
  careerRoadmap: ({ year, targetRole, weeks = 24 }) => `
Design a ${weeks}-week placement roadmap for a ${year} year student to become ${targetRole}.
Breakdown by weeks with milestones, resources, and evaluation.`,
  docChecker: ({ docText, docType }) => `
You are a strict document QA bot for ${docType}.
Analyze the text and list:
1) Critical issues
2) Missing sections
3) Grammar/style fixes
4) ATS keywords to add
5) A concise, corrected snippet`,
  motivationCoach: ({ mood }) => `
The student is feeling: ${mood}.
Respond with short, concrete tips (2-3) and a 48-hour mini-plan.
Keep it warm and encouraging, no fluff.`,
  issueDetector: ({ text }) => `
Student said: """${text}"""
Classify the issue and give exact steps to fix inside the portal.
If the problem likely needs admin help, say: ACTION_CREATE_TICKET with title + summary.`,
};
