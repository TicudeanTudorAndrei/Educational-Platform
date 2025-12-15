# EdThink – E-Learning Web Application

**EdThink** is an educational **e-learning web platform** that allows students and teachers to interact with online courses through a role-based system. 

The project was built to explore full-stack web development and AI integration using the **MERN stack**.

---

## Features

- Student Features
  - Browse and filter available courses
  - Enroll in courses with real-time availability
  - View enrolled courses in a personal dashboard
  - Interact with an **AI-powered chatbot** for learning support

- Teacher Features
  - Create, edit, and delete courses
  - Manage course availability and capacity
  - View student enrollments using a calendar-based view
  - Access **graphical statistics** showing monthly enrollments

Below there are some examples of the main functionalities:

### Authentication (Register / Login)
![Register](images/register.jpg)

### Courses Page
![Courses](images/courses.jpg)

### My Courses (Student View) and Chat Bot
![My_Courses](images/my_courses.jpg)

### Add Course (Teacher View)
![Add_Course](images/add_course.jpg)

### Course Statistics
![Statistics](images/statistics.jpg)

---

## Architecture Overview

EdThink follows a **MERN architecture**
- **Frontend:** React  
- **Backend:** Node.js + Express  
- **Database:** MongoDB  
- **Authentication:** JWT + password hashing  
- **AI Integration:** OpenAI API  

![Architecture](images/architecture.jpg)

Frontend communicates with the backend via REST APIs, while the AI chatbot is integrated as a dedicated service

---

## Security

- JWT-based authentication
- Hashed passwords
- Role-based access control (Student / Teacher)

---

## Purpose

This project was developed for **educational and learning purposes**, focusing on:
- Full-stack web development
- Secure authentication flows
- REST API design
- Database modeling
- AI integration in web applications

---

## Note

In order to work locally, the project needs a .env file that contains the DATABASE_URL and JWT_SECRET (secret key for JWT), and the API_KEY for the HuggingFace model of choice (can be changed).

