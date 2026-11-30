## ARCHITECTURAL LAYERS AND STEPS FOR THE PRD 

For the application, a three-tier architecture would be a preferred approach.
This architecture separates the application into three major layers, making developement, management, and maintainance easier.

The three layers are:

## Presentation Layer (The Frontend):

This layer of the application allows interactability between users. It consists of two interfaces:

* **student-interface:** This allows students to register, login, share their locations, select destinations, and update ride update and statuses.
* **Rider-interface:** This allows riders to register, recive ride requests, accept requests and update ride statuses.

## Application layer (The Backend):

This layer is where the main operatins of the application are handled. It recives requests from the frontend, processes them and communicates the database. For example, when a student requests a ride, the backend recives the request and searches for available riders around the student's location. 

## Data Layer (The database):

In this layer, informatin used by the application is stored and managed. This includes student details, rider information, locatins and ride history.

## Steps involved in the architecture:

1. The student or rider opens the application and logs into their account.
2. The frontend sends the user's request and communicates with the database when neccesary.
3. The backend processes the request and communicates with the database when necessary.
4. The database retrieves or stores the required information.
5. The backend sends the result back to the frontend.
6. The frontend displays the information to the user.

This architecture was selected because it separates the different responsibilities of the application and makes future modifications easier.

## The components of the backend

The backend will be divided into different components, with each component responsible for handling a particular function of the application.

These components include:

## 1. Authentification and user management

This component handles the registration and login of students and riders. It also verifies student information and ensures that users can only access features permitted for their account type.

## 2. Ride Management Component

This component handles the ride-request process. It receives requests from students, sends them to available riders and manages the different stages of a ride, such as pending, accepted, ongoing and completed.

## 3. Location and Matching Component

This component helps students locate available tricycle riders. It receives the locations of students and riders and helps identify riders who are close to the student's pickup point.

It can also consider the destinations of students to avoid assigning passengers travelling in completely different directions to the same rider.

## 4. Notification Component

This component handles notifications between students and riders. For example, when a student requests a ride, the rider receives a notification. When the rider accepts, the student is also notified.

## 5. Fare Management Component

This component manages the transportation fares approved by the university. It allows students to view the expected fare before requesting a ride and helps prevent unnecessary disagreements over transportation costs.

## 6. Payment Management Component

This component handles payment confirmations and transaction records. Students can view the rider's payment details after a request is accepted, while riders can confirm whether payment has been received.

## 7. Administration Component

This component allows the university or authorized administrators to manage the application. They can approve riders, register tricycles, update fares and review complaints submitted by students and riders.

These components will work together to ensure that the application performs its intended functions.

## Why we chose to use the technology
For the development of this application, I would use the following technologies:
Technology	Purpose
Node.js	    Backend development
Express.js	Building the backend and APIs
PostgreSQL	Database management
Socket.IO	Real-time communication
Google Maps API	Location and map services
JWT	User authentication

## 1. Node.js

I chose Node.js because it allows JavaScript to be used for backend development. It is also suitable for applications that need to handle multiple requests from different users, such as students and riders requesting transportation.

## 2. Express.js

Express.js will be used alongside Node.js to build the backend. It makes it easier to create API routes and handle requests coming from the student and rider interfaces.

## 3. PostgreSQL

I chose PostgreSQL because the application contains different types of related information, such as student accounts, rider accounts, tricycles and ride requests. PostgreSQL will help store and manage these records properly.

## 4. Socket.IO

Socket.IO will be used to provide real-time communication between students and riders. This is important because riders need to receive ride requests immediately, while students need to know when their requests have been accepted.

## 5. Google Maps API

I chose Google Maps API because the application depends heavily on location services. It will help students select pickup and destination points while allowing riders to locate students more easily.

## 6. JSON Web Token (JWT)

JWT will be used for authentication and access control. It helps ensure that only logged-in and authorized users can access certain parts of the application.
Conclusion
I chose these technologies because they provide the basic tools needed to develop a campus transportation application. They will allow the system to manage users, process ride requests, store information and support communication between students and riders.

I also believe these technologies are suitable for the first version of the application because they provide the necessary functionality without making the development process unnecessarily complicated.

