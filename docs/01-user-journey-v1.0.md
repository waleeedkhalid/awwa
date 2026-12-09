Product Documentation — Running Coach
User Journey v1.0
Approved
Version 1.0 · Web Application
Document Information
Details
Product Name
Running Coach (Temporary Name)
Document
User Journey
Version
1.0
Status
Approved
Platform
Web Application
Languages
Arabic and English
Product Type
Adaptive Running Coach
Last Updated
December 7, 2026

1. User Journey Overview
Running Coach is an adaptive running platform designed to help runners of all experience levels assess their current abilities, establish realistic running goals, receive personalized training plans, track their performance, and adapt their training based on progress and consistency.
The platform supports users with or without sports watches.
Riyadh Marathon serves as an initial marketing opportunity rather than a limitation on the product's purpose or target audience.
2. User Flow
STEP 01
Landing Page
STEP 02
Guest Access
STEP 03
User Onboarding
STEP 04
Initial Assessment
STEP 05
Running Test
STEP 06
Results Analysis
STEP 07
Goal Recommendation & Selection
STEP 08
Account Registration
STEP 09
Personalized Training Plan
STEP 10
Dashboard
STEP 11
Workout & Progress Tracking
STEP 12
Adaptive Training
STEP 13
Dynamic Reassessment
STEP 14
Goal Management
Continuous Monitoring & Improvement
3. Detailed User Journey
Stage 01 — Entry & Guest Access
Objective: Reduce entry barriers and allow users to explore the platform before creating an account.
User actions:
Visit the landing page.
Understand the platform's purpose.
Start the assessment without registration.
System behavior:
Introduce the platform.
Provide access to the onboarding process.
Allow guests to complete the assessment and view their results.
Outcome: The user begins the assessment without creating an account.
Stage 02 — User Onboarding
Objective: Collect relevant information required to understand the user's current running ability and training availability.
Proposed data collection:
Age.
Running experience.
Available training days per week.
Average weekly running distance.
Longest recent running distance.
Previous running personal records, if available.
Current injuries or physical limitations.
System behavior:
Collect relevant user information.
Validate submitted information.
Use the information to determine an appropriate running assessment.
Outcome: An initial runner profile is established.
Stage 03 — Initial Assessment
Objective: Determine the most appropriate running test based on the user's current experience and abilities.
Available tests:
Test
Distance
1K Assessment
1 km
3K Assessment
3 km
5K Assessment
5 km

System behavior:
Analyze onboarding information.
Select an appropriate running test.
Provide instructions for completing the test.
Outcome: The user receives a personalized assessment test.
Stage 04 — Running Test
Objective: Collect actual running performance data.
User actions:
Complete the recommended running test outside the platform.
Return to the platform.
Manually submit test results.
Collected data:
Test distance.
Completion time.
Average heart rate (optional).
System behavior:
Validate submitted results.
Automatically calculate average running pace.
Prepare performance data for analysis.
Outcome: The platform obtains measurable running performance data.
Stage 05 — Results Analysis
Objective: Establish the user's current running ability.
System behavior:
Analyze running test results.
Consider previous running experience.
Evaluate training history.
Determine the user's current running level.
Estimate current running capabilities.
Outcome: The user receives an assessment of their current running ability before registration.
Stage 06 — Goal Setting
Objective: Help the user establish a realistic and achievable running goal.
Supported distances:
Running Goal
Distance
5K
5 km
10K
10 km
Half Marathon
21.0975 km
Full Marathon
42.195 km

System behavior:
Recommend a suitable running distance.
Recommend a realistic target completion time.
Evaluate the feasibility of the selected goal.
User actions:
Review the recommended goal.
Accept or modify the running distance.
Accept or modify the target completion time.
Outcome: A personalized running goal is established.
Stage 07 — Account Registration
Objective: Create an account to save user information and generate a personalized training plan.
Supported authentication methods:
Email and password.
Google Sign-in.
System behavior:
Preserve previously submitted assessment information.
Associate assessment results with the newly created account.
Save the selected running goal.
Outcome: The user creates an account without repeating the assessment process.
Stage 08 — Personalized Training Plan Generation
Objective: Generate a training plan tailored to the user's abilities, goals, and availability.
System inputs:
Current running level.
Assessment results.
Running experience.
Current training volume.
Target running distance.
Target completion time.
Training availability.
Reported injuries or limitations.
System behavior:
Determine the recommended training duration.
Recommend the number of weekly training sessions.
Distribute workouts across available training days.
Consider rest and recovery requirements.
Generate a personalized training plan.
User actions:
Review the recommended training duration.
Accept or request a different duration.
Select available training days.
Review the generated training plan.
Outcome: A personalized running training plan is generated.
Stage 09 — Dashboard
Objective: Provide a centralized view of the user's training journey.
Running Dashboard
Illustrative dashboard — sample data only
Running goal
10K
Target: 45:00
Current level
Intermediate
Assessment result
Training progress
33%
Week 4 of 12
Weekly distance
28 km
Training volume
Upcoming workouts
Easy Run
Monday
6 km
Intervals
Wednesday
6 × 400 m
Easy Run
Friday
5 km
Long Run
Sunday
10 km
Dashboard components:
Running goal.
Target completion time.
Current running level.
Training progress.
Complete training plan.
Current training week.
Upcoming workouts.
Performance statistics.
System behavior:
Display the entire training plan.
Highlight the current training week.
Update information based on completed workouts and approved training adjustments.
Outcome: The user can monitor and manage their training from a single interface.
Stage 10 — Workout & Progress Tracking
Objective: Collect actual workout performance data throughout the training program.
The platform supports two workout submission methods.
Method A — Manual Entry
The user manually enters:
Distance.
Duration.
Average pace.
Average heart rate (optional).
Method B — Screenshot Upload
The user uploads a workout screenshot from Garmin or Strava.
Upload workout screenshot
AI Data Extraction
Example extracted data
Distance
10.02 km
Duration
52:18
Average pace
5:13 /km
Average heart rate
158 bpm
User Review & Correction
User Confirmation
Workout Saved
System behavior:
Extract available workout data using AI.
Display extracted information for review.
Allow the user to correct inaccurate information.
Request missing required information.
Save the workout only after user confirmation.
Update performance statistics.
Outcome: Actual workout performance becomes available for continuous training analysis.
Stage 11 — Adaptive Training
Objective: Adjust the training plan according to actual performance, training consistency, and changing circumstances.
System behavior:
Compare completed workouts with planned workouts.
Monitor performance trends.
Evaluate training consistency.
Identify potential changes in training requirements.
Recommend appropriate training adjustments.
Example scenarios:
Scenario
Potential System Recommendation
Improved performance
Gradually adjust training intensity or volume
Declining performance
Review workload and recommend appropriate adjustments
One missed workout
Continue or adjust only if necessary
Multiple missed workouts
Review and redistribute the training schedule
Extended training interruption
Recommend reassessment
Reduced training availability
Adjust the weekly training schedule

Business rules:
Missing workouts does not automatically indicate reduced running ability.
Training adjustments require user approval.
The system must not automatically replace the existing training plan without confirmation.
Outcome: The training plan evolves according to the user's needs and actual performance.
Stage 12 — Dynamic Reassessment
Objective: Maintain an accurate understanding of the user's running ability throughout the training program.
System behavior:
Review performance and training consistency weekly.
Identify meaningful performance changes.
Determine whether a new running assessment is necessary.
Recommend a new running test when appropriate.
Reevaluate the user's running level and training requirements based on new results.
Business rules:
Weekly performance reviews do not necessarily require weekly running tests.
Reassessment is based on identified needs rather than a fixed testing schedule.
Outcome: The user's running profile remains relevant throughout the training journey.
Stage 13 — Goal Management
Objective: Allow users to change their running goals as their abilities, interests, or circumstances change.
User actions:
Change the target running distance.
Change the target completion time.
Review the implications of the new goal.
Approve the updated training plan.
System behavior:
Evaluate the user's current running ability.
Assess the feasibility of the new goal.
Recalculate the recommended training duration.
Generate an updated training plan.
Request user approval before replacing the existing plan.
Outcome: The user can pursue new running goals without restarting the entire onboarding process.
4. Key Product Decisions
ID
Decision
PD-001
The product is a web application.
PD-002
Arabic and English are supported.
PD-003
The platform supports runners of all experience levels.
PD-004
Registration is not required to begin the assessment.
PD-005
Assessment results are accessible before registration.
PD-006
Running assessments combine user information and actual running tests.
PD-007
The system selects between predefined 1K, 3K, and 5K running tests.
PD-008
The system recommends realistic running goals.
PD-009
Registration is required when creating a personalized training plan.
PD-010
Training duration is determined dynamically.
PD-011
The complete training plan is visible from the beginning.
PD-012
Manual workout submission is supported.
PD-013
AI-powered Garmin and Strava screenshot extraction is supported.
PD-014
Training adjustments require user approval.
PD-015
Reassessment occurs dynamically based on user performance and needs.
PD-016
Users can change their running goals during the training program.

5. Pending Product Decisions
The following items remain unresolved and must be addressed during the Functional Requirements phase.
ID
Pending Decision
TBD-001
Whether users can manually modify individual workouts.
TBD-002
Whether users can temporarily pause their training plans.
TBD-003
How to handle users unable to complete a running assessment.
TBD-004
Whether users can select a specific race date or training start date.
TBD-005
Whether users can maintain multiple running goals simultaneously.
TBD-006
Running test selection criteria.
TBD-007
Running level classification criteria.
TBD-008
Goal feasibility validation rules.
TBD-009
Training plan generation rules.
TBD-010
Training adaptation and reassessment thresholds.
TBD-011
Mandatory and optional onboarding fields.
TBD-012
Guest assessment progress preservation.
TBD-013
Safety restrictions related to injuries and physical limitations.

6. Document Status
Item
Status
User Journey
Approved
Functional Requirements
In Progress
User Stories
Pending
Acceptance Criteria
Pending
MVP Scope
Pending
Future Features
Pending

Scope clarification: Approval of the User Journey establishes the intended user experience. It does not constitute final approval of the underlying training algorithms, business rules, or MVP implementation scope. The illustrative dashboard and example training scenarios are not finalized design or training requirements.
Recommended filename: 01 - User Journey v1.0

