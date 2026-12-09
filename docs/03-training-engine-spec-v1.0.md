Product Documentation — Running Coach
Training Engine Specification v1.0
Document Information
Details
Product Name
Running Coach (Temporary Name)
Document
Training Engine Specification
Version
1.0
Date
December 8, 2026
Status
Methodology Approved
Platform
Web Application
Languages
Arabic and English
Engine Type
Hybrid Rule-Based & AI-Assisted
Reference 01
User Journey v1.0
Reference 02
Functional Requirements v1.0
Implementation Readiness
Pending Detailed Rules and Validation

1. Document Purpose
This document defines the methodologies, decision-making processes, calculations, operational constraints, and business rules of the Running Coach Training Engine.
The Training Engine is responsible for assessing running ability, evaluating training capacity, predicting performance, recommending goals, generating personalized training plans, monitoring training progress, and adapting recommendations based on user performance and recovery.
The engine shall combine deterministic calculations, established training methodologies, predefined safety constraints, and selective artificial intelligence assistance.
The approved methodologies establish the intended behavior of the engine. Numerical thresholds, scientific formulas, medical safety protocols, and implementation parameters require further specification and validation.
2. Training Engine Architecture
Conceptual Training Engine Architecture
Input Layer
Runner Profile
Assessment Results
Training History
Running Goals
Training Availability
Recovery & Health Feedback
Rule-Based Training Engine
Classification
Performance Calculations
Goal Feasibility
Training Load
Workout Generation
Periodization
Conditional AI Assistance
Complex analysis · Personalization · Recommendations
Deterministic Validation Engine
Workload · Intensity · Recovery · Safety · Data integrity
Personalized Training Plan & Recommendations
User Review & Approval
Workout Tracking & Performance Monitoring
Continuous Evaluation & Adaptation
This diagram represents the approved functional architecture, not a finalized technical implementation.
3. Training Engine Modules
ID
Module
Status
TE-01
Running Level Classification
Approved
TE-02
Running Test Selection
Approved
TE-03
Assessment & Safety Protocol
Approved
TE-04
Performance Prediction
Approved
TE-05
VO₂ Max Estimation
Approved
TE-06
Goal Feasibility
Approved
TE-07
Training Duration & Frequency
Approved
TE-08
Training Intensity & Pace
Approved
TE-09
Training Volume
Approved
TE-10
Workout Generation
Approved
TE-11
Periodization & Progression
Approved
TE-12
Recovery & Safety
Approved
TE-13
Manual Modification Validation
Approved
TE-14
Adaptive Training
Approved
TE-15
Dynamic Reassessment
Approved
TE-16
AI Activation & Validation
Approved

4. Detailed Training Engine Specification
TE-01 — Running Level Classification
Objective
Establish an accurate and continuously updated understanding of the user's running performance and training capacity.
TE-01.1 — Classification Structure
The system shall support five running levels.
ID
Level
Description
RL-01
Novice
No or minimal running experience
RL-02
Beginner
Limited running experience and endurance
RL-03
Intermediate
Established running consistency and endurance
RL-04
Advanced
Developed performance and training capacity
RL-05
Competitive
High performance and established training capacity

TE-01.2 — Dual Classification Methodology
The system shall evaluate running performance and training capacity independently.
Classification
Evaluation Factors
Performance Level (PL)
Assessment results, running pace, personal records, reliable performance history
Training Capacity (TC)
Weekly mileage, longest recent run, running experience, consistency, recovery history

Business Rules:
Training intensity shall primarily consider current performance.
Training volume shall primarily consider training capacity.
Both classifications shall remain subject to recovery and safety constraints.
High running performance shall not automatically indicate high training capacity.
Both classifications shall be updated independently.
TE-01.3 — Classification Visibility
The system shall display an Overall Running Level and provide access to detailed classification information.
Illustrative Running Profile
Intermediate
Performance Level
Advanced
Training Capacity
Beginner
Overall Running Level
Intermediate
Performance and training capacity remain independent within the engine.
TE-01.4 — Overall Running Level Calculation
Classification Values:
Level
Numerical Value
Novice
1
Beginner
2
Intermediate
3
Advanced
4
Competitive
5

Approved Formula:
\[ Overall\ Level=\left\lfloor\frac{PL+TC}{2}\right\rfloor \]
Where:
PL = Performance Level.
TC = Training Capacity.
Fractional values are rounded down.
Classification Formula Simulator
Performance LevelAdvanced (4)
Training CapacityBeginner (2)
Calculated Average
3.0
Overall Running Level
Intermediate
Presentation metric only. This result shall not independently determine training prescriptions.
Business Rules:
Both classifications shall receive equal weighting.
Fractional values shall be rounded down.
Overall Running Level shall be used for presentation purposes only.
The engine shall use Performance Level and Training Capacity independently.
Changing a running goal shall not directly change running classification.
TE-01.5 — Insufficient Assessment Data
Data Status
System Behavior
Sufficient Data
Assign running classification
Limited Supporting Data
Assign provisional classification
Insufficient Data
Display Not Yet Assessed

Business Rules:
Missing data shall not automatically result in a Novice classification.
Provisional classifications shall be clearly identified.
High-intensity training shall not be prescribed without sufficient supporting evidence.
Classifications shall be updated when reliable data becomes available.
TE-01.6 — Performance Level Calculation
The system shall use a hybrid performance evaluation methodology.
Assessment Type
Evaluation Method
Eligible Performance Test
VDOT-based evaluation
Eligible Race Result
VDOT or applicable validated performance model
Controlled-Effort Test
Alternative evaluation methodology
Run/Walk Assessment
Multi-factor provisional evaluation
Insufficient Data
Classification unavailable or provisional

Business Rules:
VDOT shall only be calculated from eligible results.
VDOT shall not be treated as directly measured VO₂ Max.
Controlled-effort tests shall not be interpreted as maximum-effort tests.
Unsupported performance estimates shall not be displayed.
TE-01.7 — Training Capacity Calculation
Factor
Role
Average Weekly Mileage
Sustained training volume
Longest Recent Run
Endurance indicator
Running Experience
Training background
Training Consistency
Sustained workload tolerance
Recovery History
Response to training
Physical Limitations
Temporary or ongoing training constraints

The system shall use multi-factor classification rather than a single numerical indicator.
Temporary fatigue or injury may restrict training without automatically changing the underlying capacity classification.
TE-01.8 — Historical Training Data
Approved Analysis Windows:
Period
Purpose
Last 7 Days
Recent training workload
Last 4 Weeks
Current average training volume
Last 8 Weeks
Training consistency
Last 12 Weeks
Longer-term performance trends

Business Rules:
Initial classification may use self-reported data.
Recorded workout data shall progressively improve classification.
Missing data shall be distinguished from inactivity.
Users shall not be required to manually enter 12 weeks of training history.
Analysis windows shall not be treated as scientifically validated safety thresholds.
TE-01.9 — Classification Confidence
Confidence
Description
Low
Limited, incomplete, or inconsistent data
Medium
Sufficient data for preliminary classification
High
Sufficient, consistent, and reliable supporting evidence

Business Rules:
Confidence shall be evaluated separately for Performance Level and Training Capacity.
Low-confidence classifications shall be provisional.
Confidence shall reflect completeness, consistency, recency, and reliability.
Confidence classifications shall not be presented as statistical probabilities.
TE-01.10 — Classification Threshold Methodology
Classification rules shall combine scientific evidence, established training methodologies, product-specific thresholds, and practical validation.
Scientific calculations shall be documented separately from product-defined classification thresholds.
Proposed Performance Thresholds — Not Yet Approved:
Level
Proposed VDOT
Novice
Below 30
Beginner
30–39.99
Intermediate
40–49.99
Advanced
50–59.99
Competitive
60+

Proposed Training Capacity Thresholds — Not Yet Approved:
Level
Weekly Mileage
Longest Recent Run
Consistency
Novice
Below 10 km
Below 3 km
—
Beginner
10+ km
3+ km
4 weeks
Intermediate
25+ km
8+ km
8 weeks
Advanced
45+ km
15+ km
12 weeks
Competitive
70+ km
20+ km
24 weeks

The proposed classification approach assigns the highest level for which all applicable criteria are satisfied.
These thresholds require validation and shall not be treated as universal scientific standards or safety limits. The fallback classification for mixed or incomplete threshold results remains undefined.
TE-01.11 — Age & Gender Classification
Core performance thresholds shall remain standardized.
Additional age-based and gender-based performance comparisons may be displayed when suitable references and user data are available.
Demographic comparisons shall remain separate from Performance Level and Training Capacity.
Age shall still be considered in training suitability and safety rules.
Missing gender information shall not prevent classification.
Demographic comparisons shall not modify Overall Running Level.
TE-01.12 — Beginner Performance Evaluation
The system shall support alternative evaluations for beginners and controlled-effort assessments.
Data Field
Proposed Requirement
Test Completion Status
Required
Distance Completed
Required
Completion Time
Required
Running Continuity
Required
Average Pace
Calculated
RPE
Required
Walking Breaks
When applicable
Pain or Physical Discomfort
Required
Average Heart Rate
Optional

Business Rules:
Walking breaks shall not automatically constitute assessment failure.
Partial assessment results may support provisional classification.
Unsupported VDOT and VO₂ Max estimates shall not be generated.
Pain-related responses shall trigger applicable safety rules.
Pending TE-01 Specifications: Classification formulas, numerical thresholds, confidence criteria, age-grading standards, beginner evaluation methodology, and mandatory assessment fields.
TE-02 — Running Test Selection
Objective
Select an appropriate running assessment based on the user's training background, readiness, and safety eligibility.
TE-02.1 — Supported Assessments
Assessment
Proposed Target Profile
1K Run/Walk
Novice
1K Running Test
Beginner
3K Running Test
Intermediate
5K Running Test
Advanced / Competitive

The target profiles are proposed eligibility mappings rather than finalized restrictions.
Business Rules:
The system shall recommend an assessment.
Users may select a shorter or lower-intensity assessment.
More demanding assessments require eligibility validation.
Users shall not bypass safety restrictions.
TE-02.2 — Test Environment
Environment
Support
Outdoor Running
Supported
Treadmill Running
Supported

Assessment Fields:
Field
Requirement
Running Environment
Required
Surface Type
Optional
Elevation Gain
Optional
Treadmill Incline
Optional
Temperature
Optional

Treadmill and outdoor results shall not automatically be considered equivalent. Environmental correction factors require scientific validation.
TE-02.3 — Eligibility Evaluation
Safety Screening
Training Capacity Evaluation
Assessment Eligibility Validation
Distance & Intensity Selection
Assessment Instructions
Safety screening shall take priority over assessment selection.
If eligibility requirements are not met, the system shall postpone the assessment or recommend an appropriate alternative.
TE-02.4 — Previous Running Results
The system shall accept eligible historical running results as alternatives to new assessments.
Validation Factor
Purpose
Result Date
Recency
Distance
Assessment suitability
Completion Time
Performance evaluation
Effort Level
Result eligibility
Running Conditions
Reliability
Current Physical Condition
Current applicability

Significant injuries, training interruptions, or changes in physical condition may invalidate historical performance results.
TE-02.5 — Previous Results Submission
Submission Method
Support
Manual Entry
Supported
Garmin Screenshot
Primary Support
Strava Screenshot
Primary Support
Other Fitness Applications
Best-Effort Support

Users shall review and confirm extracted information before eligibility validation.
Guest users shall have access to both submission methods, subject to usage and abuse-prevention controls.
TE-02.6 — Previous Results Validity Period
Result Age
Eligibility Rule
0–30 days
Eligible subject to standard validation
31–60 days
Requires evidence of training consistency
61–90 days
Requires supporting performance data
Over 90 days
Historical reference only

These are approved product-specific rules pending practical validation.
TE-02.7 — Multiple Previous Results
The system shall evaluate all eligible historical results using recency, reliability, effort, and comparability criteria.
Business Rules:
The fastest result shall not automatically receive priority.
The most recent result shall not automatically receive priority.
Short-distance performance shall not automatically indicate long-distance endurance.
Significant unresolved inconsistencies shall trigger reassessment.
Pending TE-02 Specifications: Test eligibility thresholds, result weighting, eligible historical distances, environmental correction methodology, result conflict thresholds, and guest AI usage limits.
TE-03 — Assessment & Safety Protocol
Objective
Establish consistent assessment instructions, validation procedures, and safety restrictions.
TE-03.1 — Pre-Assessment Safety Screening
The system shall require a short safety questionnaire before every new running assessment.
Proposed Screening Factors:
Factor
Description
Current Injuries
Existing injuries
Physical Limitations
Limitations affecting running
Medical Restrictions
Restrictions on physical activity
Warning Symptoms
Symptoms requiring medical attention
Recent Illness
Recent or ongoing illness
Current Fatigue
Physical readiness indicators

Potential Actions:
Screening Result
System Action
Eligible
Permit appropriate assessment
Requires Modification
Recommend modified assessment
Not Eligible
Postpone assessment
Medical Evaluation Required
Recommend appropriate medical evaluation

Safety screening shall not constitute medical diagnosis or guarantee safe participation.
TE-03.2 — Assessment Instructions
The system shall use predefined instructions customized according to the assessment type and user profile.
Component
Description
Warm-up
Assessment preparation
Test Distance
Required distance
Target Effort
Prescribed intensity
Pacing Strategy
Pace distribution
Walking Breaks
When applicable
Stop Conditions
Safety-related stopping criteria
Cool-down
Post-assessment recovery
Result Submission
Recording instructions

Routine instruction generation shall not require AI.
TE-03.3 — Assessment Result Validation
Status
System Action
Valid
Accept result
Suspicious
Request correction or confirmation
Incomplete
Evaluate available reliable data
Invalid
Exclude from performance calculations
Safety Concern
Apply safety restrictions

Business Rules:
Invalid results shall not determine training intensity.
Incomplete results shall not automatically constitute failure.
Submitted data shall not be changed without user confirmation.
Safety concerns shall take priority over result validity.
TE-03.4 — Assessment Failure & Retesting
Reason
System Action
Excessive Effort
Recommend lower-intensity assessment
Insufficient Endurance
Recommend shorter distance or Run/Walk
Technical Issue
Allow retesting
Environmental Conditions
Recommend improved conditions
Pain or Injury
Postpone and apply safety rules
User Interruption
Allow retesting when ready
Sufficient Partial Data
Provide provisional assessment

Exhaustive assessments shall not be repeated immediately.
Provisional low-intensity training may be recommended only when sufficient supporting data and safety conditions are met.
Pending TE-03 Specifications: Medically reviewed questionnaires, stop conditions, test protocols, numerical validation limits, retesting intervals, and medical referral criteria.
TE-04 — Performance Prediction
Objective
Estimate potential running performance across supported race distances while accounting for endurance and prediction reliability.
TE-04.1 — Prediction Methodology
The system shall use a hybrid prediction methodology based on applicable mathematical models and training history.
Prediction
Description
Theoretical Race Time
Estimated performance potential
Realistic Race Time
Estimated performance range considering current endurance and readiness

Candidate models include VDOT and Riegel-based calculations. Final formula selection and applicability remain pending.
TE-04.2 — Prediction Presentation
Race Performance Predictions
Illustrative values only
5K
High confidence
Theoretical Time
20:00
Realistic Range
19:50–20:30
10K
Medium confidence
Theoretical Time
41:42
Realistic Range
42:00–44:00
Half Marathon
Low confidence
Theoretical Time
1:31:59
Realistic Range
1:35–1:45
Marathon
Unavailable confidence
Theoretical Time
3:11:51
Realistic Range
Insufficient data
Business Rules:
Prediction confidence shall be evaluated separately for each distance.
Predictions shall not guarantee future outcomes.
Theoretical performance shall not constitute race readiness.
Unsupported realistic predictions shall not be displayed.
TE-04.3 — Endurance Adjustment
Factor
Purpose
Weekly Mileage
Current training volume
Longest Recent Run
Endurance
Training Consistency
Sustained capacity
Previous Race Results
Cross-distance performance
Assessment Distance
Prediction relevance
Training Capacity
Current workload capacity

Endurance adjustments shall use predefined calculations. AI shall not invent adjustment factors.
Longer prediction distances shall require stronger supporting evidence.
TE-04.4 — Prediction Update Frequency
Event
System Action
Routine Workout
Collect supporting data
Long Run
Evaluate endurance indicators
Eligible Race Result
Recalculate predictions
Eligible Assessment
Recalculate predictions
Weekly Review
Evaluate prediction updates
Extended Interruption
Reevaluate prediction validity

Prediction updates shall not automatically change running goals or training plans.
Pending TE-04 Specifications: Prediction equations, endurance adjustments, realistic prediction ranges, confidence thresholds, and update criteria.
TE-05 — VO₂ Max Estimation
Objective
Provide estimated aerobic fitness information when suitable data and validated estimation methodologies are available.
TE-05.1 — Estimation Methodology
Data Source
Estimation Method
Eligible Performance Test
Performance-based estimation
Eligible Race Result
Performance-based estimation
Sufficient Heart Rate Data
Heart rate-based estimation
Controlled-Effort Assessment
Applicable validated methodology
Insufficient Data
Estimation unavailable

Business Rules:
Estimated VO₂ Max shall be expressed in ml/kg/min.
VDOT and VO₂ Max shall remain separate metrics.
AI shall not generate unsupported values.
Sports watch ownership shall not be mandatory.
Average heart rate alone shall not automatically qualify for VO₂ Max estimation.
TE-05.2 — Presentation & Tracking
Estimated VO₂ Max — Illustrative Data
52
ml/kg/min
+4
Estimation Confidence
Medium
Estimation Method
Performance-Based

Estimated aerobic fitness, not a laboratory measurement.
The system shall maintain estimation history and display methodology, confidence, and demographic aerobic fitness comparisons when appropriate.
Estimates produced by different methodologies shall not be directly compared without validation.
Pending TE-05 Specifications: Scientific estimation formulas, reference standards, eligibility criteria, confidence thresholds, and estimation update rules.
TE-06 — Goal Feasibility
Objective
Recommend achievable running goals and prevent training prescriptions that violate predefined constraints.
TE-06.1 — Goal Feasibility Assessment
Factor
Description
Current Performance
Current running ability
Target Performance
Desired performance
Performance Gap
Difference between current and target ability
Training Capacity
Current workload capacity
Available Duration
Available training period
Training Frequency
Available training days
Training History
Previous running experience
Physical Limitations
Training constraints

Feasibility Classification:
Status
System Action
Achievable
Generate an appropriate training plan
Challenging
Generate a plan with appropriate expectations
Unrealistic
Recommend intermediate milestones or extended duration
Unsafe
Block plans that violate safety constraints
Insufficient Data
Request additional information

TE-06.2 — Goal Recommendation
The system shall recommend one suitable primary goal and display alternative goals.
Each recommendation shall include the following information where applicable:
Target distance.
Target completion time.
Recommended duration.
Recommended weekly training frequency.
Difficulty classification.
Recommendation explanation.
Users shall be able to select recommended goals or define custom goals.
TE-06.3 — Intermediate Milestones
The system shall support dynamic intermediate milestones for ambitious long-term goals.
Illustrative Goal Progression
Current Performance — 5K in 30:00
Milestone 1 — 5K under 27:00
Milestone 2 — 5K under 25:00
Milestone 3 — 10K under 50:00
Milestone 4 — Half Marathon under 1:50
Long-Term Goal — Marathon under 3:30
Example only. This sequence is not a validated training prescription.
Business Rules:
Intermediate milestones shall not constitute independent active goals.
The training plan shall prioritize the current milestone.
Milestones shall be reevaluated as performance changes.
Users shall approve milestone adjustments.
Users shall not be required to progress through every supported distance.
TE-06.4 — Goal Types
Goal Type
Description
Target Time
Completion-Based
Complete a selected running distance
Optional
Time-Based
Achieve a specific completion time
Required

Supported Distances:
Goal
Distance
5K
5 km
10K
10 km
Half Marathon
21.0975 km
Marathon
42.195 km

Only one primary running goal shall be active at a time.
Pending TE-06 Specifications: Feasibility formulas, goal ranking, minimum preparation periods, completion readiness criteria, and milestone progression thresholds.
TE-07 — Training Duration & Frequency
Objective
Determine an appropriate training duration and distribute training sessions according to the user's availability and recovery requirements.
TE-07.1 — Training Duration Calculation
The system shall dynamically calculate recommended training duration using current performance, training capacity, goal type, target distance, availability, training history, race date, and recovery requirements.
Output
Description
Minimum Duration
Minimum duration according to predefined constraints
Recommended Duration
Personalized training period
Available Duration
Time available before the target date
Duration Feasibility
Suitability of the available duration

Insufficient preparation time shall not justify excessive training progression.
TE-07.2 — Training Frequency Calculation
Proposed Frequency Ranges — Pending Validation:
Training Capacity
Weekly Running Days
Novice
2–3
Beginner
3–4
Intermediate
3–5
Advanced
4–6
Competitive
5–7

Business Rules:
Frequency recommendations shall consider previous training frequency.
Additional running days shall be introduced gradually.
Reduced availability shall trigger goal feasibility review when necessary.
Reduced frequency shall not justify excessive individual workout loads.
TE-07.3 — Training Schedule Distribution
The system shall distribute workouts intelligently across available days.
Illustrative Weekly Schedule
Sun
Easy Run
Easy
Mon
Rest Day
Rest
Tue
Intervals
Hard
Wed
Rest Day
Rest
Thu
Easy Run
Easy
Fri
Rest Day
Rest
Sat
Long Run
Endurance
Users shall be able to specify available days and a preferred long-run day.
Workout distribution shall consider training intensity, workload, recovery intervals, and scheduling conflicts.
Pending TE-07 Specifications: Duration formulas, minimum preparation periods, frequency limits, scheduling priorities, and recovery intervals.
TE-08 — Training Intensity & Pace
Objective
Prescribe appropriate training intensity using reliable performance and physiological information.
TE-08.1 — Training Pace Calculation
The system shall support VDOT-based pace calculations for eligible assessments and alternative intensity prescriptions when required.
ID
Supported Pace
PC-01
Recovery Pace
PC-02
Easy Pace
PC-03
Long Run Pace
PC-04
Marathon Pace
PC-05
Tempo Pace
PC-06
Threshold Pace
PC-07
Interval Pace
PC-08
Repetition Pace

Business Rules:
Pace prescriptions shall reflect current running ability.
Target pace ranges shall be preferred over a single mandatory pace.
RPE shall be available when pace estimates are unreliable.
Training capacity and recovery shall constrain intensity prescriptions.
Not all pace categories shall apply to every runner.
TE-08.2 — Heart Rate Zones
Method
Required Data
Lactate Threshold Heart Rate
Reliable LTHR
Heart Rate Reserve
Maximum and resting heart rate
Maximum Heart Rate
Reliable HRmax
Estimated Maximum Heart Rate
Age and applicable formula

The system shall support five heart rate training zones, using boundaries appropriate to the selected methodology.
Business Rules:
Reliable measured values shall take priority over general estimates.
Users shall be able to provide heart rate information manually.
Estimated and measured heart rate values shall be distinguished.
The highest recorded heart rate shall not automatically be considered HRmax.
Different zone methodologies shall not be combined without validation.
TE-08.3 — Rate of Perceived Exertion
The system shall support target and actual RPE using a 1–10 scale.
Proposed RPE Scale
1
Very Light
2
Light
3
Easy
4
Comfortable
5
Moderate
6
Moderately Hard
7
Hard
8
Very Hard
9
Near Maximum
10
Maximum Effort
Individual descriptors require validation against an established RPE scale.
RPE Deviation:

RPE Deviation=Actual RPE-Target RPE
Where the target is a range, deviation handling requires an additional rule.
Consistent deviations shall trigger further analysis rather than automatic workload changes.
TE-08.4 — Training Intensity Distribution
Model
Description
Polarized
Low and high intensity with limited moderate intensity
Pyramidal
Predominantly low intensity, followed by moderate and high intensity
Threshold-Based
Increased emphasis on threshold development
Low-Intensity Focused
Aerobic endurance and base development

The system shall select appropriate intensity distribution models based on training capacity, goals, training phases, and recovery.
Illustrative Training Intensity Models
Low
Moderate
High
Polarized
80%
15%
80% low · 5% moderate · 15% high
Pyramidal
75%
20%
75% low · 20% moderate · 5% high
Threshold-Based
65%
30%
65% low · 30% moderate · 5% high
Low-Intensity Focused
95%
95% low · 5% moderate · 0% high
Percentages are illustrative, not approved training prescriptions.
Business Rules:
A universal fixed 80/20 distribution shall not be applied.
Beginner training shall prioritize low-intensity development.
Intensity distribution shall be calculated using time spent within consistently defined intensity zones.
High-intensity workloads shall comply with recovery and safety constraints.
Pending TE-08 Specifications: Pace formulas, VDOT eligibility, HR zone boundaries, methodology selection hierarchy, RPE definitions, intensity distribution percentages, and workload limits.
TE-09 — Training Volume
Objective
Determine and monitor appropriate training volume based on current training capacity, workload history, and recovery.
TE-09.1 — Initial Training Volume
Initial volume shall consider:
Factor
Purpose
Average Weekly Mileage
Habitual training volume
Weekly Running Duration
Training duration
Longest Recent Run
Endurance capacity
Training Capacity
Current workload capacity
Training Consistency
Sustained training
Training Interruption
Recent inactivity
Recovery Status
Physical readiness
Data Confidence
Reliability of available information

Historical peak mileage shall not automatically represent current training capacity.
Conservative initial workloads may be prescribed when data is limited and applicable safety conditions are satisfied.
TE-09.2 — Weekly Training Volume Progression
Action
Description
Increase
Gradually increase workload
Maintain
Preserve current workload
Decrease
Reduce workload
Deload
Implement reduced-load training
Suspend
Restrict training according to safety criteria

Business Rules:
Weekly volume progression shall be adaptive.
A fixed 10% weekly progression rule shall not be universally applied.
Workout completion alone shall not justify workload increases.
Missed workouts shall not justify excessive compensation.
Individual workout load and weekly workload shall both be monitored.
TE-09.3 — Long Run Volume
Long-run distance or duration shall consider weekly volume, recent longest run, training capacity, target distance, training phase, recovery, and availability.
The engine shall evaluate the longest completed run within the previous 30 days.
Business Rules:
Long-run volume shall not depend solely on race distance.
Both duration-based and distance-based prescriptions shall be supported.
Completing the full target race distance during training shall not be mandatory.
Recovery requirements shall take priority over progression.
TE-09.4 — Training Load Measurement
The system shall evaluate external and internal training loads.
Load Type
Measurement
External Load
Distance and duration
Internal Load
RPE and available heart rate data
Session Load
Duration × Session RPE
Weekly Load
Sum of recorded session loads

Approved Session Load Formula:

Session Load=DurationminSession RPE

Weekly Load=i=1nSession Loadi
Session Training Load Calculator
Workout Duration
60 minutes
Session RPE
3/10
Calculated Session Load
180
Arbitrary Units (AU)
60 min × 3 RPE. This value alone does not determine injury risk or training safety.
Illustrative Workout Comparison:
Easy Run
60 min × RPE 3
180 AU
Intervals
45 min × RPE 8
360 AU
Long Run
120 min × RPE 4
480 AU
Business Rules:
Missing RPE values shall not be fabricated.
Incomplete load data shall be identified.
Different load metrics shall not be combined without validation.
Training load alone shall not predict injuries.
Pending TE-09 Specifications: Initial volume formulas, progression limits, individual workout limits, long-run ratios, interruption adjustment rules, load thresholds, and missing RPE handling.
TE-10 — Workout Generation
Objective
Generate structured running workouts that satisfy individual training requirements and predefined constraints.
TE-10.1 — Workout Structure
Field
Proposed Requirement
Workout Type
Required
Workout Objective
Required
Warm-up
When applicable
Main Set
Required for running workouts
Repetitions
When applicable
Recovery Intervals
When applicable
Cool-down
When applicable
Target Pace
When reliable data is available
Target Heart Rate Zone
When reliable data is available
Target RPE
Required for running workouts
Total Distance
Specified or estimated when applicable
Estimated Duration
When calculable
Coach Instructions
Required

Illustrative Workout Structure:
Interval Training — Example
6 × 800 m
Warm-upEasy effort
10 min
Main Set4:10–4:20 min/km · RPE 7–8
6 × 800 m
RecoveryBetween repetitions
2 min
Cool-downEasy effort
10 min
Illustrative workout format, not an individualized training recommendation.
The system shall primarily use predefined workout templates and deterministic calculations, with selective AI assistance.
TE-10.2 — Workout Selection Logic
Approved Workout Types:
ID
Workout Type
WT-01
Easy Run
WT-02
Long Run
WT-03
Recovery Run
WT-04
Tempo Run
WT-05
Interval Training
WT-06
Threshold Run
WT-07
Fartlek
WT-08
Hill Repeats
WT-09
Strides
WT-10
Run/Walk
WT-11
Progression Run
WT-12
Rest Day

Workout selection shall consider performance level, training capacity, goal type, race distance, training phase, previous workouts, recovery, and availability.
Business Rules:
Workout eligibility shall be validated.
Not all workout types shall apply to every runner.
AI shall not independently select unvalidated workouts.
Selected workouts shall comply with weekly workload constraints.
TE-10.3 — Workout Substitution
Scenario
Potential Recommendation
Limited Time
Shorter workout
Excessive Fatigue
Reduced workload or rest
No Suitable Hills
Appropriate alternative workout
Unavailable Running Day
Reschedule workout
High Temperature
Change training time or environment
Pain or Injury
Apply safety rules
Insufficient Recovery
Reduce intensity or volume

The system shall preserve the original workout objective when possible and evaluate the impact of substitutions on the remaining schedule.
Substitutions shall require user approval.
Pending TE-10 Specifications: Workout templates, eligibility matrix, repetition limits, recovery intervals, frequency limits, and substitution matrix.
TE-11 — Periodization & Progression
Objective
Organize training into appropriate phases while adapting progression to user performance, recovery, and race preparation requirements.
TE-11.1 — Training Phase Structure
Base — Develop aerobic endurance and consistency.
Build — Improve endurance and training capacity.
Specific Preparation — Develop race-specific performance.
Peak — Develop target-specific readiness.
Taper — Reduce accumulated fatigue before the target event.
Recovery — Support post-event recovery.
The system shall dynamically select appropriate phases and durations.
Not all users shall be required to complete all six phases.
TE-11.2 — Training Phase Transition
Action
Description
Progress
Transition to the next phase
Extend
Extend the current phase
Maintain
Maintain current workload
Regress
Return to a previous phase
Restructure
Restructure remaining phases
Suspend
Apply safety restrictions

Business Rules:
Elapsed time alone shall not determine phase progression.
Phase objectives, performance, adherence, recovery, and remaining time shall be evaluated.
Recovery periods shall not be shortened to compensate for delays.
Phase adjustments shall require user approval.
TE-11.3 — Deload Weeks
The system shall support scheduled and adaptive reduced-load periods.
Deload decisions shall consider accumulated workload, training phase, fatigue, recovery, RPE, performance trends, and discomfort.
The system may recommend reducing training volume, intensity, or both.
Reduced loads shall not be compensated for through excessive subsequent workload increases.
TE-11.4 — Taper Strategy
The system shall generate personalized taper strategies using race distance, peak training volume, accumulated fatigue, recovery, and remaining days.
Business Rules:
Progressively reduce training volume.
Maintain appropriate intensity.
Adjust training frequency when necessary.
Avoid compensating for missed workouts.
Avoid introducing unfamiliar demanding workouts.
Reevaluate taper when race dates change.
Illustrative Periodized Workload
Conceptual workload pattern showing progression, deload periods, taper, event, and recovery. Not a numerical training rule.
TE-11.5 — Post-Race Recovery
The system shall generate individualized recovery recommendations after race completion.
The system shall evaluate race distance, duration, RPE, fatigue, discomfort, training capacity, and recovery feedback.
Post-Race Sequence:
Race Completion
Race Result Submission
Post-Race Feedback
Recovery Plan
Readiness Evaluation
New Goal Recommendation
New Training Plan
High-intensity training shall not resume before applicable recovery criteria are satisfied.
Pending TE-11 Specifications: Phase duration formulas, transition criteria, deload frequency, workload reductions, taper protocols, and post-race recovery requirements.
TE-12 — Recovery & Safety
Objective
Evaluate training readiness, recovery, pain, and physical limitations while enforcing mandatory safety constraints.
TE-12.1 — Recovery Status Assessment
The system shall use a hybrid recovery assessment methodology.
Factor
Source
Fatigue
User feedback
Muscle Soreness
User feedback
Pain or Discomfort
User feedback
Sleep Quality
User feedback
Actual RPE
Workout records
Performance Trends
Workout history
Training Load
Training engine
Resting Heart Rate
Optional
HRV
Optional

Recovery Classification:
Status
System Action
Recovered
Continue when other requirements are met
Moderate Fatigue
Monitor workload and recovery
Insufficient Recovery
Recommend reduced workload or rest
Safety Concern
Apply mandatory safety restrictions
Insufficient Data
Avoid unsupported conclusions

Missing recovery information shall not automatically indicate adequate recovery.
TE-12.2 — Recovery Check-in Frequency
Post-Workout Check-in:
Field
Proposed Input
Actual RPE
1–10
Fatigue
1–5
Muscle Soreness
1–5
Pain or Discomfort
Yes / No
Workout Completion
Completed / Partial / Missed

Pre-Workout Check-in:
Field
Proposed Input
Physical Readiness
1–5
Fatigue
1–5
Sleep Quality
1–5
Pain or Discomfort
Yes / No
Resting Heart Rate
Optional
HRV
Optional

Business Rules:
Daily check-ins shall not be mandatory.
Additional readiness assessments shall be requested when necessary.
Routine recovery analysis shall use deterministic rules.
TE-12.3 — Injury & Pain Management
Risk Classification
System Action
Normal Muscle Soreness
Monitor recovery
Mild Discomfort
Evaluate training modification
Persistent or Increasing Pain
Recommend stopping running and seeking medical evaluation
Serious Warning Symptoms
Suspend training recommendations and direct users to appropriate medical care

Mandatory Constraints:
The system shall not diagnose injuries or medical conditions.
AI shall not determine medical clearance.
Users shall not override mandatory safety restrictions.
The system shall not prescribe medication or rehabilitation treatments.
Safety rules require review by appropriately qualified healthcare professionals.
Serious or potentially urgent warning symptoms require an appropriate escalation pathway.
TE-12.4 — Training Interruption & Return to Running
Users shall be able to pause their training plans temporarily.
The system shall evaluate interruption duration, interruption reason, previous workload, current readiness, training capacity, and remaining preparation time.
Action
Description
Resume
Continue the existing training plan
Reduce
Reduce workload
Rebuild
Gradually rebuild training capacity
Reassess
Conduct a new assessment
Restructure
Restructure remaining training
Suspend
Maintain training restrictions

Business Rules:
Training interruptions shall not automatically reduce running classification.
Missed workouts shall not justify excessive workload compensation.
Injury-related interruptions shall follow applicable safety protocols.
Goal feasibility shall be reevaluated when necessary.
Modified plans shall require user approval.
Pending TE-12 Specifications: Medically reviewed screening rules, recovery thresholds, feedback scales, HRV interpretation, mandatory fields, interruption thresholds, and return-to-running protocols.
TE-13 — Manual Modification Validation
Objective
Allow users to modify training plans while maintaining training effectiveness and enforcing predefined safety constraints.
TE-13.1 — Modification Impact Analysis
Validation Level
Evaluation
Workout
Distance, duration, intensity
Daily
Total daily workload
Weekly
Weekly workload and intensity distribution
Recovery
Recovery intervals and fatigue
Phase
Training phase alignment
Goal
Goal feasibility

Modification Decision Flow:
User Modification Request
Multi-Level Validation
Acceptable
Allow modification
Suboptimal
Recommend alternatives; allow within constraints
Unsafe
Block modification
Insufficient Data
Request supporting information
TE-13.2 — Modification Conflict Resolution
The system shall identify scheduling and workload conflicts created by user modifications.
Illustrative Scenario:
Day
Original Plan
Proposed Adjustment
Monday
Easy Run
Long Run
Tuesday
Intervals
Rest
Wednesday
Rest
Intervals
Thursday
Easy Run
Easy Run
Saturday
Long Run
Easy Run

Business Rules:
Preserve unaffected workouts when possible.
Recommend adjustments to affected workouts.
Explain potential consequences.
Request user approval before applying additional changes.
Revalidate the modified schedule.
Avoid full plan regeneration unless necessary.
Pending TE-13 Specifications: Validation thresholds, workout dependencies, conflict priorities, impact calculations, and modification classification criteria.
TE-14 — Adaptive Training
Objective
Continuously evaluate actual performance and recommend appropriate changes to the training plan.
TE-14.1 — Performance Deviation Analysis
Metric
Comparison
Distance
Planned vs. actual
Duration
Planned vs. actual
Pace
Target vs. actual
Heart Rate
Target vs. actual, when available
RPE
Target vs. actual
Training Load
Planned vs. actual
Completion
Planned vs. completed
Recovery
Expected vs. reported

Performance Classification:
Status
System Action
Within Target
Continue plan
Above Target
Evaluate performance and workload
Below Target
Analyze potential causes
Excessive Effort
Evaluate workload reduction
Incomplete
Evaluate non-completion reason
Safety Concern
Apply safety restrictions
Insufficient Data
Avoid unsupported conclusions

Faster running shall not automatically indicate better performance.
Workout evaluation shall reflect the intended training objective.
TE-14.2 — Training Adherence Analysis
Metric
Description
Workout Completion
Completed scheduled workouts
Distance Adherence
Actual vs. prescribed distance
Duration Adherence
Actual vs. prescribed duration
Intensity Adherence
Compliance with prescribed intensity
Schedule Adherence
Compliance with approved schedule
Recovery Adherence
Compliance with recovery requirements

Business Rules:
Training adherence shall remain separate from running ability.
Exceeding prescribed workload shall not automatically improve adherence.
Approved schedule modifications shall become the evaluation reference.
Missing records shall not automatically indicate missed workouts.
Safety-related interruptions shall not negatively affect adherence.
TE-14.3 — Training Adjustment Triggers
The engine shall support event-based evaluation and weekly comprehensive reviews.
Trigger
System Response
Consistent Improvement
Evaluate progression
Consistent Decline
Analyze potential causes
Excessive Fatigue
Recommend workload reduction
Pain or Injury
Apply safety restrictions
Multiple Missed Workouts
Reevaluate schedule
Additional Workouts
Reevaluate load
Availability Change
Redistribute workouts
Goal Change
Reevaluate plan
Weekly Review
Evaluate overall progress

Routine detection shall use predefined rules.
AI shall be used selectively for complex scenarios.
TE-14.4 — Training Adjustment Scope
Level
Adjustment Scope
AL-01
Individual Workout
AL-02
Weekly Schedule
AL-03
Multi-Week Training
AL-04
Training Phase
AL-05
Full Training Plan
AL-06
Running Goal

The system shall prioritize the smallest sufficient adjustment scope.
Training plan version history shall be maintained.
Historical completed workout data shall remain unchanged.
TE-14.5 — Recommendation Management
Status
System Behavior
Pending
Await user decision
Accepted
Apply after validation
Rejected
Preserve existing plan within safety constraints
Modified
Revalidate proposed modification
Deferred
Postpone decision
Expired
Invalidate outdated recommendation
Superseded
Replace with newer recommendation

The system shall allow users to accept, reject, modify, or defer recommendations.
Business Rules:
Explain the reason and expected benefit of each recommendation.
Display differences between current and proposed plans.
Revalidate recommendations before application.
Avoid repeating rejected recommendations without meaningful new information.
Maintain recommendation history and user decisions.
Mandatory safety restrictions shall not be rejected or deferred.
Pending TE-14 Specifications: Deviation thresholds, adherence formulas, adjustment triggers, prioritization criteria, adjustment scope rules, recommendation expiration, and plan version management.
TE-15 — Dynamic Reassessment
Objective
Maintain an updated representation of the user's running ability without requiring unnecessary performance tests.
TE-15.1 — Running Level Update Logic
Evidence
System Action
Eligible Running Test
Reevaluate performance level
Eligible Race Result
Reevaluate performance level
Consistent Performance Improvement
Evaluate classification update
Sustained Higher Training Volume
Evaluate training capacity
Improved Endurance
Evaluate training capacity
Temporary Fatigue
Maintain classification and evaluate workload
Extended Interruption
Reevaluate current capacity
Insufficient Data
Review classification confidence

Business Rules:
Performance Level and Training Capacity shall be updated independently.
Overall Running Level shall be recalculated using the approved formula.
Both upward and downward classification changes shall be supported.
A single routine workout shall not automatically change classification.
Classification history and reasons shall be preserved.
Updated classifications shall not automatically modify training plans.
TE-15.2 — Reassessment Triggers
Trigger
System Action
Outdated Assessment
Evaluate reassessment requirements
Low Classification Confidence
Recommend reassessment
Conflicting Performance Data
Recommend a new assessment
Significant Performance Change
Evaluate need for reassessment
Extended Training Interruption
Evaluate physical readiness
Major Goal Change
Evaluate assessment suitability
User Request
Validate reassessment eligibility

Business Rules:
Reassessment shall not follow a mandatory fixed testing schedule.
Users may manually request reassessment.
Safety screening shall precede new assessments.
High-intensity assessments shall not be recommended during insufficient recovery.
Eligible assessment results may update performance predictions and training paces.
Training adjustments shall require user approval.
Pending TE-15 Specifications: Minimum evidence requirements, classification transition thresholds, reassessment intervals, trigger criteria, and eligibility thresholds.
TE-16 — AI Activation & Validation
Objective
Use artificial intelligence selectively to improve personalization while maintaining deterministic control over calculations, training constraints, safety, and operational costs.
TE-16.1 — AI Activation Logic
Approved Processing Responsibilities:
Operation
Processing Method
Pace Calculation
Rule-Based
VDOT Calculation
Rule-Based
VO₂ Max Estimation
Rule-Based
Heart Rate Zones
Rule-Based
Training Load
Rule-Based
Safety Validation
Rule-Based
Goal Feasibility
Rule-Based
Routine Workout Generation
Rule-Based
Routine Scheduling
Rule-Based
Routine Weekly Review
Rule-Based
Classification Updates
Rule-Based
Screenshot Extraction
AI
Complex Performance Analysis
AI-Assisted
Complex Plan Personalization
AI-Assisted
Complex Workout Substitution
AI-Assisted
Personalized Explanations
AI-Assisted

Business Rules:
Deterministic calculations shall be the default.
AI shall be activated when additional analysis or personalization is necessary.
AI shall not fabricate missing data.
Unnecessary AI calls shall be avoided.
AI usage, operational costs, and processing errors shall be monitored.
TE-16.2 — AI Output Validation
Input Data & Training Context
AI Recommendation
Independent Deterministic Validation
Valid
Present recommendation for user approval
Invalid
Reject, retry within limits, or use fallback
Validation Criteria:
Validation
Purpose
Data Integrity
Verify information consistency
Calculation Accuracy
Validate calculations
Workload Compliance
Enforce workload limits
Intensity Compliance
Enforce intensity constraints
Recovery Compliance
Enforce recovery requirements
Safety Compliance
Enforce mandatory safety rules
Goal Alignment
Verify goal compatibility
Schedule Compatibility
Verify scheduling requirements

Business Rules:
Unvalidated recommendations shall not be presented.
AI self-validation shall not replace independent deterministic validation.
Invalid outputs shall be rejected.
Regeneration attempts shall be limited.
Validation failures and rejection reasons shall be recorded.
TE-16.3 — AI Failure & Fallback Management
Failure Scenario
System Action
AI Service Unavailable
Use Rule-Based Engine when possible
Screenshot Extraction Failure
Enable manual entry
Invalid AI Recommendation
Reject and retry within limits
AI Usage Limit Reached
Maintain core rule-based functionality
Missing Data
Request additional information
Output Validation Failure
Reject recommendation
Plan Generation Failure
Explain the issue without generating an invalid plan

Business Rules:
AI failure shall not justify fabricated information.
Core calculations shall remain available whenever possible.
The last valid plan shall remain available unless current safety restrictions prevent its use.
AI errors shall not bypass validation.
Users shall be informed when service failures affect functionality.
Pending TE-16 Specifications: AI activation thresholds, retry limits, timeout thresholds, cost limits, usage quotas, validation parameters, and fallback criteria.
5. Approved Calculation Registry
The following calculations have been explicitly established during Training Engine discussions.
ID
Calculation
Status
CAL-01
Overall Running Level
Approved product rule
CAL-02
Average Running Pace
Approved
CAL-03
Session Training Load
Approved methodology
CAL-04
Weekly Training Load
Approved methodology
CAL-05
RPE Deviation
Approved concept; range handling pending

CAL-01 — Overall Running Level
\[ OL=\left\lfloor\frac{PL+TC}{2}\right\rfloor \]
CAL-02 — Average Running Pace

Pacemin/km=DurationminDistancekm
CAL-03 — Session Training Load

Session Load=DurationminSession RPE
CAL-04 — Weekly Training Load

Weekly Load=i=1nSession Loadi
CAL-05 — RPE Deviation

Deviation=Actual RPE-Target RPE
Additional handling rules are required for target ranges and missing values.
Important: Approval of a calculation does not establish scientifically validated thresholds for interpreting its results.
6. Training Engine Input Registry
Category
Input Data
User Profile
Age, optional gender, optional weight, optional height
Running Experience
Experience, previous records, training history
Training Capacity
Weekly mileage, longest run, frequency, consistency
Assessment
Distance, time, effort, completion status, environment
Goal
Distance, goal type, optional target time, optional race date
Availability
Available days, available duration, preferred long-run day
Workout Records
Distance, duration, pace, completion status
Physiological Data
Optional heart rate, HRmax, resting HR, LTHR, HRV
Subjective Feedback
RPE, fatigue, muscle soreness, pain, sleep quality
Training History
Completed workouts, assessments, race results
User Decisions
Goal selections, manual modifications, recommendation responses

Mandatory and optional input assignments shall be finalized in the detailed data specification.
7. Training Engine Output Registry
Category
Output
Classification
Performance Level
Classification
Training Capacity
Classification
Overall Running Level
Classification
Confidence Indicators
Performance
Average Pace
Performance
Predicted Race Times
Performance
Estimated VO₂ Max
Goal Management
Recommended Goal
Goal Management
Alternative Goals
Goal Management
Intermediate Milestones
Goal Management
Feasibility Classification
Training Prescription
Recommended Duration
Training Prescription
Weekly Training Frequency
Training Prescription
Training Phases
Training Prescription
Workout Schedule
Training Prescription
Target Pace Ranges
Training Prescription
Heart Rate Zones
Training Prescription
Target RPE
Training Monitoring
Training Volume
Training Monitoring
Training Load
Training Monitoring
Adherence Analysis
Training Monitoring
Recovery Status
Adaptive Training
Training Recommendations
Adaptive Training
Proposed Plan Adjustments
Safety
Safety Warnings and Restrictions
Reassessment
Updated Classification and Performance Estimates

Unsupported outputs shall be withheld or marked unavailable.
8. Global Training Engine Business Rules
ID
Business Rule
TE-BR-01
Safety constraints shall take priority over performance goals.
TE-BR-02
Performance Level and Training Capacity shall remain independent.
TE-BR-03
Overall Running Level shall be a presentation metric.
TE-BR-04
Missing data shall not automatically indicate low ability or adequate recovery.
TE-BR-05
Performance predictions shall be identified as estimates.
TE-BR-06
Estimated VO₂ Max shall not be presented as a laboratory measurement.
TE-BR-07
Training prescriptions shall reflect current ability rather than future ambition alone.
TE-BR-08
Users shall have one active primary running goal.
TE-BR-09
Completion-based and time-based goals shall be supported.
TE-BR-10
Sports watch ownership shall not be required.
TE-BR-11
Training workload shall not follow a universal fixed progression percentage.
TE-BR-12
Missed workouts shall not justify excessive workload compensation.
TE-BR-13
Improved performance shall not automatically justify increased workload.
TE-BR-14
Routine calculations shall use deterministic rules.
TE-BR-15
AI shall be activated selectively.
TE-BR-16
AI shall not fabricate missing information.
TE-BR-17
AI shall not override predefined training or safety constraints.
TE-BR-18
AI recommendations shall undergo independent validation.
TE-BR-19
Recommended training adjustments shall require user approval.
TE-BR-20
Mandatory safety restrictions shall apply immediately.
TE-BR-21
Users shall not override mandatory safety restrictions.
TE-BR-22
Historical workout records shall remain separate from planned workouts.
TE-BR-23
Plan modifications shall preserve unaffected workouts when possible.
TE-BR-24
The system shall not diagnose medical conditions or injuries.
TE-BR-25
Core calculations shall remain available during AI failures whenever possible.
TE-BR-26
Unsupported predictions and recommendations shall not be displayed.
TE-BR-27
Training and assessment rules shall be scientifically and practically validated before release.

9. Functional Requirements Change Register
The following approved decisions require updates to Functional Requirements v1.0.
Change ID
Affected Area
Approved Change
CR-01
FR-03 / FR-04
Accept eligible historical performance results instead of requiring a new test
CR-02
FR-04 / FR-11
Support screenshot extraction during initial assessment
CR-03
FR-05
Introduce dual running classification
CR-04
FR-05 / FR-09
Introduce Overall Running Level and detailed classification
CR-05
FR-05
Distinguish theoretical and realistic race predictions
CR-06
FR-05 / FR-09
Introduce estimated VO₂ Max confidence and history
CR-07
FR-06 / FR-08 / FR-09 / FR-14
Support completion-based goals
CR-08
FR-06 / FR-14
Support dynamic intermediate milestones
CR-09
FR-08.2
Support preferred long-run day
CR-10
FR-08.6
Introduce Specific Preparation training phase
CR-11
FR-08.7
Introduce conditional pre-workout recovery check-ins
CR-12
FR-09 / FR-12
Introduce Pause Training Plan functionality
CR-13
FR-09
Introduce training plan version history
CR-14
FR-12
Introduce recommendation lifecycle management
CR-15
FR-13
Allow user-requested reassessment
CR-16
FR-08.8 / FR-12
Introduce conditional AI activation and fallback management
CR-17
FR-08
Introduce structured workout prescriptions
CR-18
FR-08 / FR-12
Introduce post-race recovery management
CR-19
FR-10 / FR-12
Introduce session and weekly training load calculations

Required Documentation Update: Functional Requirements v1.1.
This change register identifies required revisions; it does not indicate that the previous document has already been modified.
10. Pending Scientific & Numerical Specifications
The following items remain implementation blockers for their respective training capabilities.
ID
Specification
Proposed Priority
SR-01
Performance classification thresholds
Critical
SR-02
Training capacity thresholds
Critical
SR-03
Beginner evaluation methodology
Critical
SR-04
Classification confidence rules
High
SR-05
Running test eligibility matrix
Critical
SR-06
Assessment intensity protocols
Critical
SR-07
Medical safety screening
Critical
SR-08
Assessment result validation limits
High
SR-09
Retesting intervals
High
SR-10
VDOT calculation methodology and eligibility
Critical
SR-11
Race prediction formulas
High
SR-12
Endurance adjustment formulas
High
SR-13
Prediction confidence and ranges
High
SR-14
VO₂ Max estimation methodology
Medium
SR-15
Age and gender comparison references
Medium
SR-16
Goal feasibility thresholds
Critical
SR-17
Minimum training duration
Critical
SR-18
Intermediate milestone calculations
High
SR-19
Weekly frequency limits
High
SR-20
Workout scheduling and recovery intervals
Critical
SR-21
Training pace calculations
Critical
SR-22
Heart rate zone methodology
High
SR-23
Validated RPE scale
High
SR-24
Intensity distribution rules
Critical
SR-25
Initial training volume calculation
Critical
SR-26
Weekly progression limits
Critical
SR-27
Individual session workload limits
Critical
SR-28
Long-run progression limits
Critical
SR-29
Workout generation templates
Critical
SR-30
Workout eligibility matrix
Critical
SR-31
Workout substitution rules
High
SR-32
Training phase duration
High
SR-33
Phase transition criteria
High
SR-34
Deload protocols
High
SR-35
Taper protocols
High
SR-36
Post-race recovery protocols
Critical
SR-37
Recovery classification thresholds
Critical
SR-38
Pain and injury screening rules
Critical
SR-39
Medical referral and escalation criteria
Critical
SR-40
Return-to-running protocols
Critical
SR-41
Manual modification validation limits
Critical
SR-42
Adherence calculation methodology
High
SR-43
Performance deviation thresholds
High
SR-44
Adaptive training triggers
Critical
SR-45
Adjustment scope criteria
High
SR-46
Reassessment criteria
High
SR-47
AI activation rules
High
SR-48
AI output validation parameters
Critical
SR-49
AI retry and fallback parameters
High
SR-50
AI usage and cost limits
High

Priority classifications are preliminary Product Management recommendations.
These items shall be resolved within a separate Scientific Formulas & Training Rules Specification, prioritizing the functionality selected for the MVP.
11. Training Engine Validation Strategy
The following validation strategy is proposed for implementation planning.
Validation Area
Purpose
Formula Validation
Verify numerical calculation accuracy
Boundary Testing
Verify minimum and maximum input behavior
Runner Profile Testing
Evaluate representative runner profiles
Assessment Validation
Verify assessment selection and eligibility
Workout Validation
Verify workout structure and prescriptions
Workload Validation
Verify compliance with workload limits
Safety Validation
Verify mandatory safety restrictions
Adaptation Testing
Verify training adjustment behavior
Conflict Testing
Verify manual modification handling
AI Validation
Detect unsupported or invalid AI recommendations
Failure Testing
Verify fallback behavior
Regression Testing
Ensure changes do not break existing functionality

Representative Runner Profiles
Profile
Validation Objective
Complete Beginner
Appropriate assessment and conservative starting plan
Fast Runner with Low Mileage
Separate performance from training capacity
Experienced Endurance Runner
Appropriate distance-specific training
Returning Runner
Appropriate interruption handling
Runner with Limited Availability
Schedule and goal feasibility
Runner with Unrealistic Goal
Intermediate milestone recommendation
Runner with Insufficient Data
Provisional classification
Runner Reporting Pain
Safety escalation
Runner Missing Multiple Workouts
Appropriate adaptation
Runner Exceeding Prescribed Intensity
Adherence and workload evaluation
Runner Providing Conflicting Results
Reassessment recommendation
Runner Without Sports Watch
Full access to supported core functionality
Runner Completing a Race
Post-race recovery management
Runner Modifying Workouts
Multi-level validation
AI Service Failure
Deterministic fallback

These are proposed validation scenarios, not completed tests.
12. Product Development Risks
Risk
Proposed Severity
One-month development timeline
Critical
Undefined scientific training formulas
Critical
Undefined medical safety rules
Critical
Complexity of adaptive training generation
Critical
Complexity of supporting all running levels
High
Multiple training intensity methodologies
High
Manual modification validation
High
Training plan version management
High
Recommendation lifecycle management
High
AI recommendation reliability
High
AI usage costs
Medium
Screenshot extraction accuracy
High
Insufficient historical training data
High
Prediction accuracy for longer distances
High
User data protection
High
Scientific and medical validation
Critical

The complete Training Engine represents a substantial long-term product capability rather than a confirmed one-month implementation scope.
13. Document Approval Status
16/16
Module Methodologies Approved
100% of module directions approved
TE-01 — Running Level Classification
TE-02 — Running Test Selection
TE-03 — Assessment & Safety Protocol
TE-04 — Performance Prediction
TE-05 — VO₂ Max Estimation
TE-06 — Goal Feasibility
TE-07 — Training Duration & Frequency
TE-08 — Training Intensity & Pace
TE-09 — Training Volume
TE-10 — Workout Generation
TE-11 — Periodization & Progression
TE-12 — Recovery & Safety
TE-13 — Manual Modification Validation
TE-14 — Adaptive Training
TE-15 — Dynamic Reassessment
TE-16 — AI Activation & Validation
Approval Area
Status
Training Engine Direction
Approved
Module Methodologies
Approved
Document Consolidation
Completed
Consolidated Document Approval
Awaiting Product Owner
Numerical Specifications
Pending
Scientific Validation
Pending
Medical Safety Validation
Pending
Final MVP Scope
Pending
Implementation Readiness
Not Yet Ready

Approval Limitation: This document consolidates the approved Training Engine decisions. Illustrative examples, newly assigned identifiers, preliminary risk priorities, validation scenarios, and previously proposed numerical thresholds do not constitute finalized implementation requirements.
Recommended filename: 03 - Training Engine Specification v1.0

