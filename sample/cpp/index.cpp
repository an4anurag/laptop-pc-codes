## 🏦 System Design: Video Know Your Customer (V-KYC) Platform

This system design challenge focuses on building a scalable, high-availability platform to manage and execute remote video-based customer verification (V-KYC), incorporating complex operational constraints like resource management and scheduling.

### 📝 Problem Statement: Optimized V-KYC Queue Management

Design a V-KYC platform that connects bank customers seeking verification with available Agents . The system must prioritize **customer wait time** while efficiently managing Agent availability and ensuring fairness.

#### Core Functional Requirements:

1.  **Customer Initiation:** A customer initiates a V-KYC request from the bank's mobile app or website.
2.  **RM Availability:** The system must track the real-time availability of Agentss. An Agents is available if they are **Logged In** and **Not currently attending a V-KYC session**.
3.  **V-KYC Window:** The system defines a fixed number of simultaneous V-KYC windows (e.g., 50). If all windows are full, new customers must waits.


#### Non-Functional Requirements (NFRs):

* **Scalability:** Must handle 1,000 requests per hour (peak).
* **Latency:** Agent assignment must be near real-time (sub-100ms).
* **High Availability (HA):** The system must tolerate the failure of any single component.



//customerdetails
// columns-> id, details,
// 

// customers
//    -> id, timer

//agentdetails
//  columns-> id, details,
// 
// 


// agentAvaibilty
// cl -> id, isAvailable(-1, 0, 1);
// 
// 
// 

// interaction
// -> cid, aid
// q.pop() && isAvailable = 1; windowcnt++;
