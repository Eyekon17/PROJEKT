## SHAPE-OF-SYSTEM DECISIONS AND THE REASON
 We decided on a 3-tier Client-Server Architecture.

 The application will use a three-tier architecture which consists of the following;

### 1. Presentation Layer (Frontend)
 This is the part that is interacted with by users. Students will use it to regester, request rides, input destinations and track the rides they have made. 
 Drivers will alo use it to receive and accept ride requests sent by students.

### 2. Application Layer (Backend) 
This layer handles the main operations of the application, such as matching students with available Keke drivers, processing the ride requests, managing the user accounts and updating ride statuses.

### 3. Data Layer (Database)
This stores important information such as student accounts, driver details, ride requests, made by students, locations to pickup students, destinations s and ride history.

## REASON FOR THE DECISION
We chose the three-tier architecture because it separates the user interface, application logic and data storeage. This makes the application easier to maintain, update and troubleshoot. It also allows us to improve individual parts of the system without having to re-build the whole application.


## DATABASE DECISION AND HOSTING PLAN
PostgreSQL (Relational Database)
    We chose PostgreSQL because the application will handle structured information that has relationships with another one.
    For example:
    i. A student can request multiple rides
    ii. A driver can accept multiple ride requests over time.
    iii. Each ride has a pickup location, destination and status.
    iv. Each ride request must be associated with a student, and once accepted, a driver.

PostgreSQL enables it that these records are organized into related tables, making information easier to collect, retrieve and manage.

## HOSTING DECISION: CLOUD HOSTING
We plan to host the database using Supabase, which provides managed PostgreSQL database hosting.

The backend application can be hosted on a cloud platform such as Render, while users access the application through the internet.

We chose cloud hosting because it allows students and drivers to access the application without the inconvenience of needing to be connected to the same local network. It also provides room for future expansion.


## WHAT TO BUY AND WHAT TO BUILD
 We will use a combination of existing services and custom-built features.
    WHAT TO BUY/USE                 |   WHAT TO BUILD
    ----------------------------------------------------------------------------------
    Cloud hosting services          |   Student registration and login interface

    Map and location services
    (Google Maps API)               |   Ride booking system

    Managed database hosting
    (Supabase)                      |   Driver and students dashboards

    Authentication services
    (Supabase Auth)                 |   Driver matching system

    Domain name                     |   Ride tracking and status updates

## REASON FOR THE DECISION

    We decided to use existing services for features such as maps, authentication and cloud hosting because developing these from scratch would require more time, money, and technical resources.

    However, the main features will be built as they are specific to our application's purpose. These include the ride booking system, driver matching systems and ride management features.

    This approach will reduce development time and costs while allowing us to maintain control over the application's main functionality.

 ## SUMMARY
    SHAPE OF SYSTEM | THREE-TIER CLIENT-SERVER ARCHITECTURE

    DATABASE        |  PostgreSQL

    DATABASE HOSTING | Supabase

    BACKEND HOSTING | Render

    WHAT TO BUY/USE | Maps API, cloud hosting, authentication services
    
    WHAT TO BUILD   | Booking system, driver matching, dashboards and ride-tracking.


