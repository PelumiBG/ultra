# ULTRA App

Ultra is a messaging app that allows a real time messaging. Built with node.js and express

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [Folder Structure](#folder-structure)

## Features
 
- Custom JWT Authentication and secure login  
- RESTful API with Node.js and Express  
- Modular controller and route structure  
- Real-time Messaging via Socket.io
- Welcome Emails on Signup
- MySQL for Data Management

## Tech Stack

- **Backend Framework:** Node.js with Express.js
- **Database:** MySQL 
- **Authentication:** JWT (JSON Web Tokens)  

## Setup Instructions

To get started with the backend locally:

1. **Install Node.js**

   Download and Install from the official website if you don't have it installed: [http://nodejs.org](https://nodejs.org)

2. **Install MySQL**
   If you haven't done that already, create an account
   - https://www.mysql.com/products/workbench/

3. **Clone the repository**

   ```bash
   git clone https://github.com/PelumiBG/ultra.git
   cd ultra/src
   ```

4. **Install dependencies**

   Run the command below to install all required packages
   ```bash
   npm install
   ```

5. **Set up environment variables**

   Open .env and copy the example file below to fill in the required values
   ```
    DB_USER=
    DB_PASS=
    DB_NAME=ultra
    DB_PORT=
    CLIENT_URL=
    DB_DIALECT=
    DB_HOST=
   ```

6. **Run the application**

   Start the server with the command below:
   ```bash
   npm run start
   ```
   You should get a confirmation message in the terminal indicating that the server is running.

## Folder Structure