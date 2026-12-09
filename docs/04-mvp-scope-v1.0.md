MVP-20 — Final Scope Optimization
Approved
Approved Requirement:
The MVP shall follow a lean development approach, prioritizing the core running coaching experience, mandatory safety requirements, and essential operational capabilities.
The project shall operate within a total capacity of 160 team hours, consisting of 128 planned development hours and 32 contingency hours.
Non-essential capabilities shall be deferred. Mandatory safety, security, and privacy requirements shall not be compromised to meet the development deadline.
The revised priorities approved in MVP-20 shall supersede conflicting priorities in MVP-01 through MVP-19.
Approved decisions
20/20
Scope approval
100%
Team capacity
160 h
Development timeline
4 weeks
Scope approved — implementation readiness remains pending.
تم اعتماد جميع قرارات نطاق الـ MVP. فيما يلي الوثيقة الإنجليزية المجمعة، مع تطبيق تعديلات تقليص النطاق الأخيرة.
04 — MVP Scope v1.0
Running Coach
Minimum Viable Product — Scope Definition
Document Information
Details
Document ID
RC-04
Version
1.0
Date
December 8, 2026
Status
Scope Approved
Implementation Status
Pending Readiness
Approved Decisions
MVP-01 to MVP-20
Platform
Web Application
Languages
Arabic and English
Methodology
MoSCoW

1. Purpose
This document defines the approved scope, priorities, constraints, exclusions, dependencies, development capacity, and release requirements for the first production release of Running Coach.
The MVP shall deliver a personalized, adaptive, and safety-oriented running coaching experience while minimizing development complexity and operational costs.
This document distinguishes long-term product capabilities from first-release commitments.
2. Reference Documents
Document
Status
01 — User Journey v1.0
Approved
02 — Functional Requirements v1.0
Approved
03 — Training Engine Specification v1.0
Approved
04 — MVP Scope v1.0
Approved

Where MVP scope decisions conflict with earlier feature priorities, the approved MVP scope shall determine first-release commitments.
The underlying product requirements shall remain available for future development.
3. Project Constraints
Constraint
Approved Value
Development period
4 weeks
Team size
2 members
Weekly hours per member
20 hours
Total team capacity
160 hours
Planned development
128 hours
Contingency
32 hours
Platform
Responsive Web Application
Languages
Arabic and English
Development approach
AI-assisted development
Training engine
Rule-based
Business model
Free at launch
Initial marketing opportunity
Riyadh Marathon
Release strategy
Phased release

4. Product Positioning
Running Coach is a general-purpose running coaching platform designed to help users improve their running fitness and prepare for running events through personalized training plans.
The Riyadh Marathon shall serve as the initial marketing opportunity rather than defining the permanent identity or functional boundaries of the product.
5. MVP Objectives
Enable users to receive personalized running training plans.
Assess running levels and current training capacity.
Validate running goals and training feasibility.
Provide structured daily and weekly workouts.
Track workout completion and performance.
Adapt training plans based on weekly feedback.
Enforce medical and training safety constraints.
Support Arabic and English users.
Validate product adoption, engagement, and retention.
6. Core User Journey
Discover Running Coach
Create Account
Complete Adaptive Onboarding
Complete Safety Screening
Assess Running Level
Select Running Goal
Validate Goal Feasibility
Generate Personalized Training Plan
View Daily and Weekly Workouts
Complete and Log Workouts
Evaluate Weekly Progress
Adapt Training Plan
Continue Training Toward Goal
Safety validation shall apply throughout the user journey.
7. Target Running Levels
Running Level
Final MVP Priority
Novice
Must Have
Beginner
Must Have
Intermediate
Must Have
Advanced
Won't Have
Competitive
Won't Have

The architecture shall accommodate future expansion to all approved running levels.
The ability to classify a runner shall not imply the ability to generate a supported training plan for that runner.
8. Supported Running Goals
Running Goal
Final MVP Priority
Start Running
Must Have
Improve General Running Fitness
Must Have
5K
Must Have
10K
Must Have
Half Marathon
Must Have
Full Marathon
Must Have
Ultra Marathon
Won't Have
Trail Running
Won't Have

All supported goals shall remain conditional upon validated training methodologies, user readiness, training capacity, available preparation time, and safety constraints.
Unsupported or infeasible goals shall not result in unsafe training prescriptions.
9. Final MoSCoW Scope
9.1 Must Have — Mandatory Release Scope
M01 — User Accounts
Registration and authentication.
Login, logout, and account recovery.
Cloud-based data persistence.
Profile management.
Privacy consent and account deletion.
M02 — Simplified Adaptive Onboarding
Running experience and training history.
Current training capacity.
Available performance data.
Running goal and applicable race date.
Training availability.
Initial safety screening.
Automatic and provisional level classification.
Optional gender, weight, and height.
M03 — Running Goal Validation
Goal eligibility assessment.
Preparation duration validation.
Training capacity validation.
Alternative recommendations for infeasible goals.
M04 — Rule-Based Training Engine
Personalized training plan generation.
Level-based training prescriptions.
Weekly training schedules.
Workout type selection.
Distance, duration, and intensity prescriptions.
Training progression.
Recovery and rest scheduling.
Training phase management.
Mandatory safety validation.
M05 — Simplified Weekly Adaptation
Weekly performance evaluation.
Workout completion analysis.
Missed workout handling.
User-reported difficulty assessment.
Rule-based training adjustments.
Immediate safety-related interventions.
M06 — Manual Workout Logging
Workout completion status.
Actual distance and duration.
Automatic average pace calculation.
Perceived exertion (RPE).
Pain and discomfort reporting.
M07 — Essential Dashboard
Today's workout.
Weekly training schedule.
Current running goal and level.
Training plan progress.
Weekly running distance.
Workout completion rate.
Workout history.
Applicable race countdown.
Safety alerts.
M08 — Rule-Based Recommendations
Predefined workout explanations.
Validated training recommendations.
Core functionality independent of AI services.
M09 — Medical & Training Safety
Initial medical and readiness screening.
Training load restrictions.
Recovery requirements.
Red flag detection.
Pain and injury reporting.
Immediate safety interventions.
Training suspension.
Validated training resumption.
Appropriate medical referral guidance.
Safety disclaimers.
M10 — Simplified Plan Management
View training plan and workout details.
Change training availability.
Controlled workout rescheduling.
Change running goal or race date.
Pause, resume, or cancel training.
Recalculate plans following material changes.
Preserve historical workout records.
Maximum of one active training plan per user.
M11 — Essential In-App Notifications
Safety alerts.
Training plan change notifications.
Upcoming and missed workout indicators.
Weekly assessment reminders.
M12 — Localization & Accessibility
Arabic and English.
RTL and LTR support.
Language switching.
Mobile-responsive and desktop-responsive layouts.
Localized training and safety content.
Localized error messages.
Metric measurement units.
Localized dates and times.
Basic accessibility.
M13 — Essential Operational Management
Secure administrative access.
Application and engine error monitoring.
Training rule version tracking.
Database backup and recovery.
Account suspension.
Administrative action logging.
Emergency training generation disablement.
M14 — Free Product Access
Free access to all released functionality.
No payment requirement.
M15 — Public Landing Page
Bilingual product introduction.
Core product value proposition.
Registration CTA.
Riyadh Marathon promotional section.
Basic SEO.
Privacy policy and terms of use.
M16 — Production Quality
HTTPS.
Secure authentication.
User data isolation.
Server-side input validation.
API rate limiting.
Sensitive data protection.
Database integrity.
Error handling.
Automated critical functionality tests.
Separate production and testing environments.
Performance monitoring.
Critical error alerts.
M17 — Release Readiness
Internal alpha testing.
Controlled beta testing.
Scientific and safety validation.
Security and privacy validation.
Bilingual user journey testing.
Production deployment.
Rollback mechanism.
User feedback channel.
Post-launch monitoring.
Conditional public launch.
9.2 Should Have — Secondary Scope
These capabilities shall only be implemented after mandatory functionality is sufficiently complete.
ID
Capability
S01
Missed workout reasons
S02
Optional average heart rate logging
S03
Basic weekly progress summaries
S04
Manual plan regeneration
S05
Previous training plan history
S06
Safety intervention history
S07
Environmental safety warnings
S08
In-app notification center
S09
Notification preferences
S10
Google Sign-In
S11
Personal data export*
S12
Automatic language detection
S13
Basic user management interface
S14
User feedback management
S15
Product usage analytics
S16
Adoption and retention measurement
S17
Future monetization compatibility
S18
Marketing campaign tracking
S19
Frequently asked questions
S20
Product screenshots
S21
Load testing
S22
Automated CI/CD
S23
Beta feedback analytics
S24
Automated release management

*Any capability required by applicable legal or privacy obligations shall become mandatory.
9.3 Could Have — Optional Scope
ID
Capability
C01
Estimated VO2 Max
C02
Maximum heart rate logging
C03
Workout notes
C04
Interval-by-interval logging
C05
Multiple alternative training plans
C06
Automatic daily optimization
C07
Workout substitution
C08
Calendar export
C09
Automated weather integration
C10
Motivational messages
C11
Profile pictures
C12
Apple Sign-In
C13
Imperial measurement units
C14
Dark mode
C15
Feature flag management interface
C16
Dedicated race campaign pages
C17
Automated scalability
C18
Waitlist system
C19
Large-scale marketing campaign

Could Have features shall not consume contingency capacity required for mandatory development, safety validation, or defect resolution.
9.4 Won't Have — Deferred Scope
Category
Excluded Capabilities
Running levels
Advanced and Competitive plans
Running goals
Ultra Marathon and Trail Running
Assessment
Guided performance tests and advanced physiological assessments
AI
All runtime AI integrations and conversational coaching
Tracking
GPS, real-time tracking, wearable integration, activity file imports
Analytics
Advanced performance trends, race predictions, fatigue analytics, readiness scores, physiological analytics
Training management
Multiple active plans, unrestricted editing, custom workout builder
Medical
Diagnosis, rehabilitation plans, injury prediction, AI medical assessment
Notifications
Email reminders, email summaries, web push, SMS, WhatsApp
Engagement
Gamification, badges, streak rewards
Accounts
Phone authentication, social profiles, coach-managed accounts
Administration
Custom admin dashboard, training rules editor, advanced BI
Monetization
Payments, subscriptions, advertisements, premium interest tracking
Marketing
Referral programs, blogs, CMS, automated campaigns
Platform
Native mobile apps, additional languages, voice-guided workouts
Infrastructure
Microservices, multi-region deployment, enterprise infrastructure

Won't Have means excluded from the first release, not permanently rejected from the product roadmap.
10. Training Engine Boundaries
Conceptual generation flow. Safety checks also apply before assessment, during adaptation, and following workout feedback.
The training engine shall:
Use validated numerical rules and deterministic calculations.
Generate plans only for supported running levels and goals.
Reject infeasible or unsafe training prescriptions.
Adapt training plans using structured workout data.
Preserve completed workout records when recalculating plans.
Maintain consistency between scheduling, adaptation, and safety rules.
Operate independently of runtime AI services.
Scientific formulas, thresholds, and numerical limits shall be defined in the Training Engine Specification and its subsequent approved revisions.
11. Safety Principles
The following decision hierarchy shall apply:
Priority
Decision Category
1
Medical Safety
2
Training Safety
3
Recovery Requirements
4
User Preferences
5
Performance Goals

User preferences and performance objectives shall never override mandatory safety constraints.
Safety interventions shall not be delayed until the weekly adaptation cycle.
The application shall not present itself as a medical diagnosis or rehabilitation service.
Unvalidated training or medical safety rules shall not be deployed to users.
12. Development Capacity & Budget
Total team capacity
160 h
Weekly team capacity
40 h
● Planned: 128 h (80%)
● Reserve: 32 h (20%)
Work Package
Allocated Hours
Scientific specifications and safety validation
24
Architecture and infrastructure
8
Authentication and onboarding
10
Training engine
22
Safety system implementation
12
Weekly adaptation and plan management
12
Workout logging and dashboard
12
Localization and responsive design
8
Landing page and essential operations
4
Testing and deployment
16
Planned work
128
Contingency
32
Total
160

Approved planning allocation. These figures represent capacity targets, not validated task-level effort estimates.
13. Release Strategy
Internal Alpha
Validate internal functionality, engine calculations, safety logic, and technical reliability.
Controlled Beta
Evaluate the validated product with selected runners and collect structured feedback.
Release Readiness Review
Conduct a formal Go / No-Go assessment.
Public MVP
Launch the approved product and Riyadh Marathon marketing campaign.
Post-Launch Monitoring
Monitor technical reliability, training engine behavior, safety interventions, and user feedback.
The four-week development target shall not override release readiness requirements.
14. Release Acceptance Criteria
Release Readiness Checklist
0/13
All final Must Have capabilities implemented
Mandatory scientific specifications approved
Required Functional Requirements changes resolved
Medical and training safety rules professionally reviewed and validated
All critical safety tests passed
No unresolved critical defects
Core user journeys successfully tested
Security and privacy requirements satisfied
Arabic and English interfaces validated
Backup and recovery verified
Emergency engine disablement tested
Rollback mechanism verified
Controlled beta successfully completed
Public release criteria not yet confirmed.
Working checklist. Checking an item does not independently verify its implementation.
15. Dependencies & Implementation Blockers
ID
Dependency
Status
Impact
D01
50 scientific and numerical specifications
Pending
Critical
D02
19 Functional Requirements v1.1 changes
Pending
Critical
D03
Medical safety rules
Not ready
Critical
D04
Training safety rules
Not ready
Critical
D05
Technical architecture
Pending
High
D06
Database and data model
Pending
High
D07
Authentication provider
Pending
High
D08
Hosting provider
Pending
High
D09
Privacy and regulatory review
Pending
Critical
D10
Detailed acceptance criteria
Pending
High
D11
Training engine test cases
Pending
Critical
D12
Operational budget
Pending
High
D13
Task-level effort estimation
Pending
High
D14
Product identity and domain
Pending
Medium
D15
Simplified feature boundaries
Pending
High
D16
Qualified safety reviewers
Pending
Critical

16. Risk Register
Risk
Severity
Mitigation
Development capacity exceeded
Critical
Prioritize mandatory scope and formally approve further reductions
Unsafe training prescriptions
Critical
Validated rules, safety enforcement, and automated testing
Scientific validation delays
Critical
Prioritize specifications required by released capabilities
Sensitive data exposure
Critical
Secure storage, access control, and privacy validation
Inaccurate running classification
High
Provisional assessment and conservative handling
Conflicting training adjustments
High
Consistent rule-based recalculation
AI-generated code defects
High
Code review and automated testing
Insufficient beta testing
High
Conditional public release
Poor Arabic localization
Medium
Centralized translation and bilingual testing
Unexpected operating costs
Medium
Managed services and no runtime AI
Scope creep
High
Formal change control

17. Product Success Metrics
Metric
Purpose
Priority
Registration conversion rate
Acquisition
Should
Onboarding completion rate
User experience
Should
Training plan activation rate
Core value
Should
Weekly active users
Engagement
Should
Workout completion rate
Adherence
Must
7-day retention
Early retention
Should
30-day retention
Long-term retention
Should
Plan generation failure rate
Reliability
Must
Application error rate
Technical quality
Must
Safety intervention count
Safety monitoring
Operational
User satisfaction
Product validation
Should

Numerical success targets shall be established separately. No unapproved adoption or retention targets are implied by this document.
18. Scope Change Control
Any proposed feature addition or scope modification shall be evaluated against:
User value.
Development effort.
Safety implications.
Operational cost.
Technical dependencies.
Impact on the release timeline.
New features shall not automatically enter the MVP because they are approved as long-term product capabilities.
Any change affecting mandatory functionality, development capacity, or release requirements shall require explicit approval.
19. Decision Register
01
Target Running Levels
B
02
Supported Running Goals
C
03
Adaptive Onboarding
B
04
Rule-Based Training Engine
B
05
Weekly Plan Adaptation
B
06
Structured Manual Logging
B
07
Essential Progress Analytics
B
08
Optional AI Assistance
B
09
Rule-Based Safety System
B
10
Controlled Plan Management
B
11
Notifications & Engagement
B
12
Essential Cloud Accounts
B
13
Bilingual Responsive Experience
B
14
Essential Operations
B
15
Free MVP & Future Premium Interest
D
16
Landing Page & Acquisition
B
17
Production-Ready Quality
B
18
Phased Launch
B
19
160-Hour Development Capacity
C
20
Lean MVP Optimization
B
MVP-20 supersedes earlier decisions concerning deferred capabilities, including Advanced running plans, guided assessments, runtime AI, external notifications, custom administration dashboards, and premium interest tracking.
20. Final Approval Status
Deliverable
Status
MVP scope decisions
Approved
Consolidated MVP scope
Completed
Development capacity
Approved
Development feasibility
Not yet verified
Scientific specifications
Pending
Safety validation
Pending
Technical architecture
Pending
Implementation readiness
Not ready
Production release readiness
Not ready

End of Document — 04 — MVP Scope v1.0
