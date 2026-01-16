#    SECURE AUTHENTICATION API (Node.js+Express+PostgreSQl)


## Description : 
A backend-only REST API implementing secure user authentication with JWT, bcrypt password hashing, PostgreSQL persistence, and production-grade patterns like transactions and idempotent registration.

## Tech Stack:

Node.js 

Express.js

PostgreSQL

JWT Authentication

Bcrypt

pg(PostgreSQL Client)

## SetUp Instructions:

### Clone the repo : git clone <repo>



### Go to project directiory : cd project


### Create .env file in your project with following keys 


PORT=4000  
DB_HOST=localhost  
DB_USER=postgres  
DB_PASSWORD=yourpassword  
DB_NAME=auth_app  
JWT_SECRET=your_secret_key  


### Run locally
 npm install
 node src/server.js

### Run tests

npm run tests


### API Endpoint :

POST /register → Register new user

POST /login → Login and receive JWT

GET /profile → Protected route (requires Authorization header)

Auth example : Authorization: Bearer <token> 
