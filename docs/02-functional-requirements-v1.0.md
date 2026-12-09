Product Documentation — Running Coach
Functional Requirements v1.0
Document Information
Details
Product Name
Running Coach (Temporary Name)
Document
Functional Requirements
Version
1.0
Status
Functional Direction Approved
Product Owner
Product Management
Platform
Web Application
Languages
Arabic and English
Development Target
One Month
Last Updated
December 7, 2026
Reference Document
User Journey v1.0

1. Document Purpose
This document defines the functional requirements, system behavior, business rules, and operational constraints of Running Coach.
The platform aims to provide personalized running assessments, goal recommendations, training plans, performance tracking, and adaptive training through a combination of predefined training rules and artificial intelligence.
The functional requirements define the intended product capabilities. Final implementation priorities shall be established in the MVP Scope document.
2. Functional Requirements Overview
ID
Functional Area
Status
FR-01
Guest Access
Approved
FR-02
User Onboarding
Approved
FR-03
Initial Assessment
Approved
FR-04
Running Test
Approved
FR-05
Results Analysis
Approved
FR-06
Goal Setting
Approved
FR-07
Authentication
Approved
FR-08
Training Plan Generation
Approved
FR-09
Dashboard & Plan Management
Approved
FR-10
Workout Tracking
Approved
FR-11
AI Screenshot Extraction
Approved
FR-12
Adaptive Training
Approved
FR-13
Dynamic Reassessment
Approved
FR-14
Goal Management
Approved

3. Detailed Functional Requirements
FR-01 — Guest Access
Objective: Reduce entry barriers and allow users to experience the platform before registration.
Functional Requirements:
FR-01.01 — The system shall allow users to start and complete assessments without registration.
FR-01.02 — The system shall temporarily preserve guest assessment progress.
FR-01.03 — Users shall be able to resume their assessment using the same browser.
FR-01.04 — Users shall be able to view assessment results without registration.
FR-01.05 — Registration shall be required when generating a personalized training plan.
FR-01.06 — Previously collected assessment data shall be transferred to the user's account upon registration.
Business Rules:
Guest users shall not be required to create an account before viewing assessment results.
Registration shall not require users to repeat completed onboarding or assessment steps.
Pending Decisions:
Guest data retention period.
Guest data expiration and recovery behavior.
FR-02 — User Onboarding
Objective: Collect relevant information to establish the user's initial running profile.
Data Requirements:
ID
Data Field
Requirement
DF-01
Age
Required
DF-02
Gender
Optional
DF-03
Weight
Optional
DF-04
Height
Optional
DF-05
Running Experience
Required
DF-06
Average Weekly Running Distance
Required
DF-07
Longest Recent Run
Required
DF-08
Personal Records
Optional
DF-09
Training Availability
Required
DF-10
Injuries & Physical Limitations
Required

Functional Requirements:
FR-02.01 — The system shall collect onboarding information.
FR-02.02 — The system shall validate submitted information.
FR-02.03 — Users shall be able to skip optional fields.
FR-02.04 — Users without running experience shall be able to complete onboarding.
FR-02.05 — The system shall use onboarding information to establish an initial runner profile.
Business Rules:
Missing optional data shall not prevent assessment or training plan generation.
Beginners shall not be required to provide historical running data.
Onboarding shall not require account registration.
Pending Decisions:
Input validation ranges.
Running experience categories.
Historical training data periods.
Minimum supported user age.
Injury-related safety criteria.
How optional demographic and physical data will be used.
FR-03 — Initial Assessment
Objective: Select an appropriate running assessment based on the user's current profile.
Supported Assessments:
Assessment
Distance
1K Assessment
1 km
3K Assessment
3 km
5K Assessment
5 km

Functional Requirements:
FR-03.01 — The system shall analyze onboarding data.
FR-03.02 — The system shall select an appropriate predefined running test.
FR-03.03 — Assessment selection shall consider running experience, weekly mileage, longest recent run, injuries, and physical limitations.
FR-03.04 — The system shall provide instructions for completing the selected assessment.
FR-03.05 — The system shall postpone assessment when predefined safety conditions are not met.
Business Rules:
Assessment selection shall not rely solely on self-reported experience.
Optional onboarding data shall not be required for test selection.
Safety shall take priority over performance assessment.
Pending Decisions:
Test selection thresholds.
Assessment eligibility criteria.
Alternative assessment procedures.
FR-04 — Running Test
Objective: Collect measurable running performance data through an appropriate running test.
Supported Test Methods:
Runner Profile
Test Method
Beginner
Controlled-effort running or run/walk test
Intermediate
Higher-effort performance test based on readiness
Advanced
Maximum sustainable pace time trial, when appropriate

Functional Requirements:
FR-04.01 — The system shall determine appropriate test intensity.
FR-04.02 — The system shall provide test-specific instructions.
FR-04.03 — Users shall complete running tests outside the platform.
FR-04.04 — Users shall manually submit assessment results.
FR-04.05 — The system shall automatically calculate average running pace.
FR-04.06 — The system shall validate submitted assessment results.
Assessment Data:
Data Field
Requirement
Test Distance
Required
Completion Time
Required
Average Pace
Calculated
Average Heart Rate
Optional

Business Rules:
Results shall be interpreted according to the prescribed assessment intensity.
Controlled-effort tests shall not be interpreted as maximum-effort tests.
Users shall be able to discontinue an assessment.
Unsafe testing conditions shall prevent the system from recommending continued testing.
Pending Decisions:
Test intensity definitions.
Incomplete assessment handling.
Assessment result validity criteria.
Safety restrictions.
FR-05 — Results Analysis
Objective: Evaluate current running ability and provide a personalized performance report.
Functional Requirements:
FR-05.01 — The system shall analyze assessment results and onboarding information.
FR-05.02 — The system shall determine the user's estimated running level.
FR-05.03 — The system shall generate performance estimates when sufficient reliable data is available.
FR-05.04 — The system shall display assessment results before registration.
Performance Report:
Output
Description
Running Level
Current running ability classification
Average Pace
Calculated assessment pace
Predicted Race Times
Estimated performance across supported distances
Recommended Training Paces
Suggested workout intensities
Recommended Weekly Mileage
Suggested weekly running volume
Estimated VO₂ Max
Estimated aerobic capacity when sufficient data is available
Performance Summary
Overview of current running capabilities

Business Rules:
Predictions shall be clearly identified as estimates.
Calculations shall account for assessment type and intensity.
Unreliable or unsupported estimates shall not be displayed.
Missing optional data shall not prevent assessment completion.
Pending Decisions:
Running level classifications.
Race prediction formulas.
Training pace formulas.
VO₂ Max estimation methodology.
Minimum data and reliability requirements.
FR-06 — Goal Setting
Objective: Help users establish realistic running goals based on their current capabilities.
Supported Running Goals:
Goal
Distance
5K
5 km
10K
10 km
Half Marathon
21.0975 km
Full Marathon
42.195 km

Functional Requirements:
FR-06.01 — The system shall recommend a running distance.
FR-06.02 — The system shall recommend a target completion time.
FR-06.03 — Users shall be able to accept or modify recommended goals.
FR-06.04 — The system shall evaluate goal feasibility.
FR-06.05 — Users shall be able to retain ambitious goals as long-term objectives.
FR-06.06 — The system shall recommend achievable intermediate milestones when necessary.
FR-06.07 — The system shall explain why a selected goal may be unrealistic.
Business Rules:
Unrealistic goals shall not directly determine training volume or intensity.
Intermediate milestones shall require user approval.
Training plans shall reflect current ability and achievable progression.
Pending Decisions:
Goal feasibility thresholds.
Intermediate milestone calculation rules.
Goal recommendation methodology.
FR-07 — Authentication
Objective: Enable users to create and access personal accounts.
Supported Authentication Methods:
Authentication Method
Supported
Email & Password
Yes
Google Sign-in
Yes

Functional Requirements:
FR-07.01 — The system shall support email and password registration.
FR-07.02 — The system shall support Google Sign-in.
FR-07.03 — The system shall provide email verification functionality.
FR-07.04 — Users shall be able to generate an initial training plan before verifying their email.
FR-07.05 — The system shall transfer guest assessment data to the registered account.
FR-07.06 — The system shall support account login and logout.
FR-07.07 — The system shall support password recovery, subject to final confirmation.
Business Rules:
Registration shall be required when generating a personalized training plan.
Email verification shall not prevent initial training plan generation.
Users shall not repeat completed assessments after registration.
Pending Decisions:
Email verification deadlines.
Restrictions for unverified accounts.
Password recovery requirements.
Account recovery and data protection rules.
4. Training Plan Generation
FR-08 — Training Plan Generation
Objective: Generate personalized, adaptive, and safety-constrained running training plans based on user assessments, goals, availability, and performance.
Training Plan Generation Flow
Runner Profile
Assessment Results
Running Goal
Training Availability
Training History
Physical Limitations
Rule-Based Training Engine
Calculations · Training rules · Safety constraints
AI Personalization Layer
Personalization · Recommendations · Explanations
Training & Safety Validation
Personalized Training Plan
Performance Monitoring & Adaptive Training
Conceptual functional flow, not a finalized technical architecture.
FR-08.1 — Training Duration
Functional Requirements:
FR-08.1.01 — The system shall recommend an appropriate training duration.
FR-08.1.02 — Users shall be able to accept or modify the recommended duration.
FR-08.1.03 — Users shall be able to specify a race date.
FR-08.1.04 — If no race date is provided, the system shall recommend a suitable training duration.
FR-08.1.05 — The system shall evaluate goal feasibility within the available training period.
FR-08.1.06 — The system shall recommend alternative goals or extended training durations when necessary.
Business Rules:
Training plans shall not be compressed beyond predefined safety limits.
Alternative goals and durations shall require user approval.
Pending: Minimum training duration and goal feasibility thresholds.
FR-08.2 — Training Frequency
Functional Requirements:
FR-08.2.01 — The system shall recommend an appropriate weekly training frequency.
FR-08.2.02 — Users shall be able to select available training days.
FR-08.2.03 — The system shall generate training schedules based on user availability.
FR-08.2.04 — The system shall reevaluate goal feasibility when availability differs from the recommended frequency.
FR-08.2.05 — The system shall recommend adjustments to goals or training duration when necessary.
Business Rules:
Reduced training frequency shall not result in excessive individual workout loads.
Workout scheduling shall consider recovery requirements.
Goal and duration adjustments shall require approval.
Pending: Minimum and maximum training frequency by goal and running level.
FR-08.3 — Workout Types
Supported Workout Types:
ID
Workout Type
Description
WT-01
Easy Run
Low-intensity aerobic running
WT-02
Long Run
Extended endurance training
WT-03
Recovery Run
Low-intensity recovery session
WT-04
Tempo Run
Sustained moderate-to-hard running
WT-05
Interval Training
Repeated efforts with recovery periods
WT-06
Threshold Run
Training around an estimated physiological threshold
WT-07
Fartlek
Variable-speed running
WT-08
Hill Repeats
Repeated uphill running efforts
WT-09
Strides
Short, controlled accelerations
WT-10
Run/Walk
Alternating running and walking
WT-11
Progression Run
Gradually increasing running intensity
WT-12
Rest Day
Scheduled training recovery

Functional Requirements:
FR-08.3.01 — The system shall support the defined workout types.
FR-08.3.02 — The system shall select workouts based on the user's ability, goal, and training phase.
FR-08.3.03 — Workout selection shall consider recovery and physical limitations.
Business Rules:
Not all workout types shall be included in every training plan.
Workout selection shall comply with predefined training rules.
Approved Scope Restriction: Running workouts and rest days only.
Future Features: Strength training, stretching, mobility, and cross-training.
FR-08.4 — Training Intensity
Supported Intensity Methods:
Method
Measurement
Pace
Minutes per kilometer
Heart Rate Zones
Beats per minute
RPE
Perceived exertion scale of 1–10

Functional Requirements:
FR-08.4.01 — The system shall support pace-based training prescriptions.
FR-08.4.02 — The system shall support heart-rate-based training prescriptions.
FR-08.4.03 — The system shall support RPE-based training prescriptions.
FR-08.4.04 — The system shall select appropriate intensity methods based on workout type, running level, and available data.
FR-08.4.05 — Training intensity shall be reevaluated when reliable performance changes are identified.
Business Rules:
Heart rate zones shall only be provided when sufficient reliable data is available.
Sports watch ownership shall not be required.
Training intensity shall consider physical limitations and recovery.
Pending: Pace formulas, heart rate zone methodology, RPE definitions, and intensity distribution rules.
FR-08.5 — Training Volume
Functional Requirements:
FR-08.5.01 — The system shall support distance-based workouts.
FR-08.5.02 — The system shall support duration-based workouts.
FR-08.5.03 — The system shall select appropriate volume measurements for each workout type.
FR-08.5.04 — The system shall calculate weekly training volume.
FR-08.5.05 — Training volume shall be determined using current ability, historical training volume, goals, training duration, frequency, and physical limitations.
Business Rules:
Training volume shall not be determined solely by the target race distance.
Initial training volume shall reflect current running capabilities.
Training volume shall consider recovery requirements.
Pending: Volume limits, weekly load distribution, and comparison methodology for distance-based and duration-based workouts.
FR-08.6 — Training Progression
Objective: Support periodized training plans with dynamic workload progression.
Supported Training Phases:
ID
Training Phase
Objective
TP-01
Base Phase
Develop aerobic endurance
TP-02
Build Phase
Improve endurance and performance
TP-03
Peak Phase
Develop goal-specific readiness
TP-04
Taper Phase
Reduce fatigue before the target event
TP-05
Recovery Phase
Support post-event recovery

Functional Requirements:
FR-08.6.01 — The system shall support periodized training plans.
FR-08.6.02 — The system shall determine appropriate training phases.
FR-08.6.03 — The system shall determine the duration of each selected phase.
FR-08.6.04 — The system shall evaluate performance, consistency, and recovery before recommending workload adjustments.
FR-08.6.05 — The system shall support increasing, maintaining, or reducing workload.
Business Rules:
Weekly workload increases shall not follow a universal fixed percentage.
Improved performance shall not automatically trigger increased workload.
Not all training phases are required for every plan.
Training adjustments shall require user approval.
Pending: Progression limits, phase transition criteria, and recovery thresholds.
FR-08.7 — Recovery Management
Functional Requirements:
FR-08.7.01 — The system shall schedule appropriate rest and recovery days.
FR-08.7.02 — The system shall evaluate workout performance and user-reported feedback.
FR-08.7.03 — The system shall identify potential indicators of excessive fatigue or insufficient recovery.
FR-08.7.04 — The system shall recommend workload adjustments when necessary.
FR-08.7.05 — The system shall support post-workout feedback collection.
Post-Workout Feedback:
Data Field
Input
Perceived Exertion
RPE scale of 1–10
Fatigue Level
User-reported fatigue
Pain or Discomfort
User-reported symptoms
Workout Completion
Completed / Partially Completed / Not Completed

Business Rules:
Improved performance shall not override recovery requirements.
Pain and physical limitations shall take priority over performance goals.
Recovery management shall not depend on sports watch ownership.
Training adjustments shall require user approval.
Pending: Mandatory feedback fields, fatigue scales, recovery criteria, and safety escalation rules.
FR-08.8 — Training Plan Generation Logic
Objective: Generate personalized training plans using a hybrid rule-based and AI-assisted approach.
Component Responsibilities:
Function
Responsible Component
Training calculations
Rule-Based Engine
Training pace calculations
Rule-Based Engine
Workload limits
Rule-Based Engine
Goal feasibility
Rule-Based Engine
Intensity distribution
Rule-Based Engine
Recovery constraints
Rule-Based Engine
Safety validation
Rule-Based Engine
Training personalization
AI-Assisted
Complex performance analysis
AI-Assisted
Personalized recommendations
AI-Assisted
Complex training adjustments
AI-Assisted
Recommendation explanations
AI-Assisted

Functional Requirements:
FR-08.8.01 — The system shall use a hybrid training generation approach.
FR-08.8.02 — The system shall generate training plans within predefined constraints.
FR-08.8.03 — AI-generated recommendations shall be validated before presentation to users.
FR-08.8.04 — The system shall selectively use AI when additional analysis or personalization is necessary.
Business Rules:
AI shall not override predefined training and safety constraints.
Routine calculations shall use deterministic rules and formulas.
Training calculations shall follow validated training methodologies.
AI shall not be treated as the sole authority for training safety.
Pending:
Scientific references.
Training calculation formulas.
Training engine rules.
AI activation criteria.
AI output validation.
AI failure and fallback behavior.
5. Dashboard and Training Management
FR-09 — Dashboard & Training Plan Management
Objective: Provide a centralized interface for monitoring and managing training.
Dashboard Components:
ID
Component
DB-01
Running Goal
DB-02
Target Completion Time
DB-03
Current Running Level
DB-04
Training Progress
DB-05
Complete Training Plan
DB-06
Current Training Week
DB-07
Upcoming Workouts
DB-08
Performance Statistics
DB-09
Training Recommendations

Functional Requirements:
FR-09.01 — The system shall display the complete training plan.
FR-09.02 — The system shall highlight the current training week.
FR-09.03 — The system shall display upcoming workouts.
FR-09.04 — The system shall display training progress and performance statistics.
FR-09.05 — The system shall display training recommendations.
FR-09.06 — Users shall be able to reschedule workouts.
FR-09.07 — Users shall be able to modify workout distances.
FR-09.08 — Users shall be able to modify workout durations.
FR-09.09 — Users shall be able to modify workout intensity and pace.
FR-09.10 — Users shall be able to add workouts.
FR-09.11 — Users shall be able to delete workouts.
FR-09.12 — Users shall be able to change workout types.
FR-09.13 — The system shall evaluate proposed modifications.
FR-09.14 — The system shall reevaluate affected portions of the training plan.
Modification Examples:
User Action
System Response
Increase distance
Evaluate workload and recommend suitable distance
Increase intensity
Evaluate suitability and recovery
Delete workout
Explain potential impact on progress
Reschedule workout
Evaluate workout distribution
Add workout
Evaluate overall training load
Reduce training volume
Reevaluate goal feasibility when necessary

FR-09.1 — Manual Modification Restrictions
Objective: Preserve user control while preventing modifications that violate predefined safety constraints.
User Requests Workout Modification
Training & Safety Evaluation
Acceptable
Allow modification
Suboptimal
Recommend alternatives and allow modification
Unsafe
Block modification and suggest alternatives
Functional Requirements:
FR-09.1.01 — The system shall evaluate manual modifications before applying them.
FR-09.1.02 — The system shall classify modifications based on training effectiveness and safety constraints.
FR-09.1.03 — The system shall provide explanations and alternative recommendations.
FR-09.1.04 — The system shall prevent modifications that violate predefined safety constraints.
Business Rules:
Acceptable modifications shall be allowed.
Suboptimal modifications shall be allowed with recommendations.
Modifications exceeding predefined safety constraints shall be blocked.
Manual modifications shall be considered in future training analysis.
AI shall not override safety constraints.
Pending: Modification classification criteria, validation rules, and safety thresholds.
6. Performance Tracking
FR-10 — Workout Tracking
Objective: Collect actual running performance data and evaluate training adherence.
Functional Requirements:
FR-10.01 — Users shall be able to record scheduled workouts.
FR-10.02 — Users shall be able to record unscheduled workouts.
FR-10.03 — Users shall be able to associate recorded workouts with scheduled sessions.
FR-10.04 — Users shall be able to record additional workouts independently.
FR-10.05 — The system shall support manual workout entry.
FR-10.06 — The system shall support AI-powered screenshot extraction.
FR-10.07 — The system shall compare actual performance against planned workouts.
FR-10.08 — The system shall evaluate the impact of additional workouts on training load and recovery.
FR-10.09 — The system shall update performance statistics after workout confirmation.
Workout Data Requirements:
Data Field
Requirement
Workout Date
Required — proposed
Distance
Required
Duration
Required
Average Pace
Automatically calculated
Average Heart Rate
Optional
Associated Scheduled Workout
Optional

Business Rules:
Actual workout data shall be preserved separately from planned workout data.
Additional workouts shall contribute to training load analysis.
Recording a workout shall not automatically modify the training plan.
Recommended adjustments shall require user approval.
Pending Decisions:
Confirmation of mandatory workout date.
Duplicate workout detection.
Recorded workout editing.
Recorded workout deletion.
Mandatory post-workout feedback fields.
FR-11 — AI Screenshot Extraction
Objective: Simplify workout data submission using screenshots from fitness applications.
Supported Sources:
Source
Support Level
Garmin
Primary Support
Strava
Primary Support
Other Fitness Applications
Best-Effort Support

Functional Requirements:
FR-11.01 — Users shall be able to upload workout screenshots.
FR-11.02 — The system shall attempt to extract available workout data.
FR-11.03 — The system shall display extracted data for review.
FR-11.04 — Users shall be able to correct inaccurate information.
FR-11.05 — Users shall be able to complete missing required fields.
FR-11.06 — The system shall validate extracted data.
FR-11.07 — The system shall save workout data only after user confirmation.
FR-11.08 — Users shall be able to switch to manual entry if extraction fails.
Supported Data Extraction:
Data Field
Extraction Requirement
Workout Date
When available
Distance
Required before saving
Duration
Required before saving
Average Pace
Extracted or calculated
Average Heart Rate
Optional

Extraction Flow:
Upload Screenshot
AI Data Extraction
Data Validation
User Review & Correction
User Confirmation
Save Workout
Business Rules:
AI shall not fabricate missing data.
Extracted data shall be validated for consistency.
Unreadable images shall not prevent manual workout submission.
Direct Garmin and Strava API integrations are outside the MVP scope.
Pending Decisions:
Supported image formats.
Maximum file size.
Image retention and deletion policies.
Extraction accuracy requirements.
Duplicate detection.
AI processing failure handling.
7. Adaptive Training and Reassessment
FR-12 — Adaptive Training
Objective: Adapt training recommendations based on actual performance, adherence, recovery, and changing circumstances.
Analysis Frequency:
Analysis Type
Frequency
Workout Analysis
After each recorded workout
Comprehensive Review
Weekly
Safety Warnings
When relevant indicators are detected
AI-Assisted Analysis
When required

Functional Requirements:
FR-12.01 — The system shall analyze performance after each recorded workout.
FR-12.02 — The system shall conduct comprehensive weekly reviews.
FR-12.03 — The system shall compare planned and actual performance.
FR-12.04 — The system shall evaluate adherence, workload, fatigue, and recovery.
FR-12.05 — The system shall recommend training adjustments when necessary.
FR-12.06 — The system shall explain the reasoning behind recommended adjustments.
FR-12.07 — The system shall request user approval before applying recommended changes.
FR-12.08 — The system shall selectively use AI for complex analysis and recommendations.
Analysis Responsibilities:
Analysis Task
Method
Pace and distance calculations
Rule-Based
Planned vs. actual comparison
Rule-Based
Workout completion and adherence
Rule-Based
Routine weekly statistics
Rule-Based
Training load monitoring
Rule-Based
Safety threshold validation
Rule-Based
Complex performance analysis
AI-Assisted
Personalized recommendations
AI-Assisted
Complex training adjustments
AI-Assisted
Recommendation explanations
AI-Assisted

Example Scenarios:
Scenario
Potential System Response
Consistent performance improvement
Evaluate progression opportunities
Declining performance
Analyze potential causes
Excessive fatigue
Recommend recovery or workload reduction
Reported pain
Display safety warnings and apply relevant constraints
Single missed workout
Evaluate whether adjustment is necessary
Multiple missed workouts
Review training distribution
Extended interruption
Evaluate reassessment requirements
Additional workouts
Reevaluate workload and recovery

Business Rules:
Routine analysis shall use predefined calculations and rules.
AI shall not be triggered unnecessarily after every workout.
Minor performance deviations shall not automatically trigger plan changes.
Missing workouts shall not automatically indicate reduced running ability.
Safety-related indicators shall trigger relevant warnings.
All recommended training adjustments shall require user approval.
AI recommendations shall remain within predefined constraints.
Pending Decisions:
AI activation criteria.
Performance deviation thresholds.
Training adherence thresholds.
Weekly review methodology.
Recommendation prioritization.
AI failure handling.
FR-13 — Dynamic Reassessment
Objective: Maintain an up-to-date estimate of the user's running ability.
Functional Requirements:
FR-13.01 — The system shall evaluate running ability using recorded workout data.
FR-13.02 — The system shall update estimated running levels when sufficient reliable data is available.
FR-13.03 — The system shall recommend new running assessments when necessary.
FR-13.04 — The system shall explain why reassessment is recommended.
FR-13.05 — New assessment results shall be considered in future training recommendations.
FR-13.06 — The system shall preserve historical assessment results.
Reassessment Scenarios:
Scenario
System Action
Consistent improvement
Update estimated ability when sufficient evidence exists
Consistent decline
Analyze potential causes
Extended interruption
Recommend reassessment
Significant goal change
Evaluate reassessment requirements
Insufficient performance data
Recommend a new test
Stable performance
Continue monitoring

Business Rules:
Reassessment shall not follow a mandatory fixed testing schedule.
A single workout shall not be sufficient to establish a significant change in running ability.
Missing workouts shall not automatically indicate reduced running ability.
Updated running levels shall not automatically modify training plans without approval.
Reassessment shall consider physical readiness and safety requirements.
Pending Decisions:
Reassessment thresholds.
Minimum reliable data requirements.
Confidence criteria.
Assessment history management.
FR-14 — Goal Management
Objective: Allow users to modify running goals while maintaining a consistent training journey.
Functional Requirements:
FR-14.01 — The system shall support one active primary running goal per user.
FR-14.02 — Users shall be able to change their running goal at any time.
FR-14.03 — Users shall be able to modify their target running distance.
FR-14.04 — Users shall be able to modify their target completion time.
FR-14.05 — Users shall be able to modify their race date.
FR-14.06 — The system shall evaluate the feasibility of updated goals.
FR-14.07 — The system shall determine whether reassessment is required.
FR-14.08 — The system shall generate an updated training plan.
FR-14.09 — Users shall approve updated plans before replacing existing plans.
Business Rules:
Only one primary running goal shall be active at a time.
Users shall not have multiple independent active training plans.
Intermediate milestones may support the primary goal without becoming separate active goals.
Goal changes shall not delete historical workout data.
Updated goals shall comply with predefined training and safety constraints.
Approved Scope Restriction: One active primary goal per user.
Future Features: Multiple coordinated running goals.
8. Global Business Rules
The following business rules apply across all functional areas.
ID
Business Rule
BR-01
Users shall be able to complete initial assessments without registration.
BR-02
Optional data shall not prevent users from accessing core functionality.
BR-03
Running performance predictions shall be identified as estimates.
BR-04
Safety constraints shall take priority over performance goals.
BR-05
AI shall not override predefined training and safety rules.
BR-06
System-generated training adjustments shall require user approval.
BR-07
Manual workout modifications shall be evaluated before application.
BR-08
Missing workouts shall not automatically indicate reduced running ability.
BR-09
Actual workout records shall be preserved separately from planned workouts.
BR-10
AI-generated workout data shall require user confirmation before saving.
BR-11
AI shall not fabricate missing workout data.
BR-12
Sports watch ownership shall not be required.
BR-13
Users shall have one active primary running goal.
BR-14
Routine analysis shall prioritize predefined rules and calculations.
BR-15
AI shall be used selectively for additional analysis and personalization.
BR-16
The platform shall support Arabic and English.

9. Pending Requirements & Product Decisions
The following decisions must be resolved before the relevant functionality can be considered implementation-ready.
ID
Pending Decision
Priority
TBD-01
Guest data retention
Medium
TBD-02
Onboarding input validation
High
TBD-03
Running experience classification
High
TBD-04
Running test selection thresholds
Critical
TBD-05
Assessment intensity definitions
Critical
TBD-06
Incomplete assessment handling
High
TBD-07
Running level classification
Critical
TBD-08
Race prediction formulas
High
TBD-09
Estimated VO₂ Max methodology
Medium
TBD-10
Goal feasibility calculations
Critical
TBD-11
Intermediate milestone calculations
High
TBD-12
Email verification restrictions
Medium
TBD-13
Minimum training duration
Critical
TBD-14
Training frequency constraints
High
TBD-15
Training pace calculations
Critical
TBD-16
Heart rate zone methodology
High
TBD-17
RPE definitions
High
TBD-18
Training volume limits
Critical
TBD-19
Training intensity distribution
Critical
TBD-20
Workload progression rules
Critical
TBD-21
Training phase transition criteria
High
TBD-22
Recovery assessment criteria
Critical
TBD-23
Injury and safety restrictions
Critical
TBD-24
Manual modification validation
Critical
TBD-25
Workout editing and deletion
Medium
TBD-26
Duplicate workout detection
Medium
TBD-27
Mandatory workout feedback fields
High
TBD-28
Screenshot upload restrictions
Medium
TBD-29
Screenshot extraction accuracy
High
TBD-30
AI activation criteria
High
TBD-31
AI output validation
Critical
TBD-32
AI fallback behavior
High
TBD-33
Adaptive training thresholds
Critical
TBD-34
Dynamic reassessment criteria
High
TBD-35
Training plan pause functionality
Medium
TBD-36
Assessment history management
Medium
TBD-37
User data retention and deletion policies
High
TBD-38
Final MVP scope
Critical
TBD-39
Minimum supported user age
Critical
TBD-40
Password and account recovery requirements
High
TBD-41
Workout date requirements
Medium
TBD-42
Use of optional demographic and physical data
Medium

Priority classifications are preliminary Product Management recommendations and have not been individually approved.
10. Confirmed Scope Restrictions
The following restrictions have been established during product discussions.
Feature
Scope Decision
Platform
Web Application
Languages
Arabic and English
Running Workouts
Supported
Rest & Recovery Days
Supported
Strength Training
Future Feature
Mobility Training
Future Feature
Stretching Programs
Future Feature
Cross-Training
Future Feature
Direct Garmin Integration
Future Feature
Direct Strava Integration
Future Feature
Multiple Independent Training Plans
Not Supported in MVP
Multiple Active Running Goals
Future Feature
Fully Autonomous AI Training Decisions
Not Supported
Automatic Plan Changes Without Approval
Not Supported

11. Product Development Risks
Risk
Severity
One-month development timeline
High
Complexity of personalized training generation
Critical
Undefined scientific training rules
Critical
Undefined safety thresholds
Critical
Manual workout modification complexity
High
AI-generated recommendation reliability
High
Screenshot extraction accuracy
High
AI operating costs
Medium
Limited performance data for beginners
High
Dynamic training adjustment complexity
High
User data privacy and security
High

The approved functional direction represents a substantial product scope. Not all approved capabilities are guaranteed to fit within the one-month MVP development timeline.
The final MVP Scope document shall determine implementation priorities.
12. Product Documentation Status
14/14
Functional areas approved
Functional direction completed. Detailed implementation rules remain pending.
Product Vision
Pending
Target Audience
Pending
User Personas
Pending
User Journey
Approved
Functional Requirements
Completed
Training Engine Specification
Pending
User Stories
Pending
Acceptance Criteria
Pending
MVP Scope
Pending
Future Features
Pending
13. Document Approval
Item
Status
Functional Product Direction
Approved
Functional Requirements Consolidation
Completed
Detailed Training Logic
Pending
Safety Rules
Pending
Final MVP Scope
Pending
Implementation Readiness
Not Yet Ready

Approval limitation: This document consolidates the approved functional decisions. Individual requirement identifiers, preliminary risk classifications, and priority assignments were introduced for documentation purposes. Unresolved requirements remain subject to Product Owner approval.
Recommended filename: 02 - Functional Requirements v1.0


