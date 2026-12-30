# Motocross race

## Purpose

Offer a short, replayable single-player motocross race against computer riders on one course.

## ADDED Requirements

### Requirement: Control the rider
The game SHALL provide keyboard and touch controls for throttle, boost, lane selection and bike pitch.

#### Scenario: Accelerate and steer
- **WHEN** a player holds throttle and changes lane
- **THEN** the rider accelerates and moves to the selected lane

### Requirement: Race mechanics
The game SHALL simulate obstacles, jumping, boost heat, crashes and computer riders over one course.

#### Scenario: Boost overheats
- **WHEN** boost is held until the engine overheats
- **THEN** the rider loses speed until the engine cools

### Requirement: Finish and restart
The game SHALL display the finishing result and allow the player to restart the race.

#### Scenario: Cross finish
- **WHEN** the player reaches the end of the course
- **THEN** the result and replay control are shown

### Requirement: Pause and compatibility
The game SHALL allow pause and resume and explain when WebGPU is unavailable.

#### Scenario: Unsupported browser
- **WHEN** WebGPU initialization fails
- **THEN** the player sees an actionable compatibility message
