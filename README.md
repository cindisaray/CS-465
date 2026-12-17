# CS 465 – Travlr Getaways

## Project Overview

Throughout this course, I worked on developing a full stack web application for Travlr Getaways using the MEAN stack, which includes MongoDB, Express, Angular, and Node.js. The application consists of a customer-facing website where customers can browse available trips and an administrator application where authorized users can add and update trip information.

## Architecture

Throughout this project, I had the opportunity to work with different types of frontend development. I started with a basic website using HTML, CSS, and JavaScript. As the course progressed, I learned how to use Express and Handlebars to display information dynamically rather than manually updating the HTML. Working with Angular was a little different because it allowed me to create a more interactive application where administrators could add and edit trips without having to reload the entire webpage.

MongoDB was used for the backend because it provides more flexibility when storing information compared to a traditional relational database. Since the application stores different types of trip information, such as names, dates, prices, and descriptions, MongoDB made sense for this project. Using Mongoose also helped keep the information organized and consistent.

## Functionality

One thing I learned throughout this course was the difference between JavaScript and JSON. JavaScript is a programming language used to add functionality to an application, while JSON is a format used to store and transfer information. In this project, JSON helped connect the frontend and backend by allowing trip information to be passed through the API.

There were several times throughout the project when I had to go back and make changes to my existing code. One example was replacing static HTML with Handlebars templates so that trip information could be displayed dynamically. Another example was replacing the temporary trip data in Angular with actual data retrieved from the database. I also created a reusable trip card component, which made it easier to display multiple trips without having to write the same code repeatedly. This helped me understand why reusable components are important when developing and maintaining an application.

## Testing

Testing was a big part of this project, especially when I started connecting the frontend to the backend. I used Postman to test different API methods, including GET, POST, PUT, and DELETE. Each method serves a different purpose, whether it is retrieving information, adding new information, updating existing information, or deleting it. The endpoints determine where those requests are sent.

Testing became a little more challenging once security was added because certain requests required authentication. I had to make sure users could log in successfully and that users who were not logged in could not access protected pages. I also tested the functionality of the application by adding a trip called Cancun Getaway and changing its price from $1,499 to $1,599. Seeing the updated information displayed correctly helped me better understand how the frontend, backend, and database communicate with one another.

## Reflection

This course was definitely challenging for me, but I feel like I learned a lot throughout the process. There were several times when I felt overwhelmed, especially when I ran into errors and did not understand what was causing them. However, working through those errors helped me become more comfortable with troubleshooting and taught me the importance of testing my code throughout development.

As someone who is interested in combining technology, data, and healthcare, I believe the skills I gained throughout this course will be helpful in my future career. I gained more experience working with databases, APIs, application security, GitHub, and different development frameworks. I also gained a better understanding of how an application is developed from start to finish.

Although I still have a lot to learn, completing this project made me feel more confident in my abilities as a computer science student. It was rewarding to see everything come together after spending several weeks working on different parts of the application. I am proud of what I was able to accomplish and look forward to continuing to build on these skills.