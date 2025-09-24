# Event Check-in System - Design Decisions

### 1. Database Choice: PostgreSQL
**Decision**: PostgreSQL was chosen as the primary database.
I chose PostgreSQL as the database because it's reliable and prevents errors like double check-ins through its strong transaction system. It automatically creates unique IDs, validates data types (like ticket categories), and can handle many people checking in at once without slowing down. PostgreSQL also has built-in features that make searches fast and keep the event check-in system running smoothly even with lots of users.

### 2. Database Structure Design
I built two main tables: a ticket table for storing ticket information and a check_in_log table that tracks all check-in activities. I used UUID primary keys to create unique, unguessable IDs that work well across multiple systems. The separate log table keeps a complete history of all check-in attempts, which helps with tracking and prevents issues. I did set up ticket types as database enums (like VIP, Standard, Student) to prevent invalid data entry and improve performance. 

### 3. Backend Architecture: NestJS
I chose NestJS with TypeORM because it keeps code organized and easy to maintain. NestJS uses TypeScript which catches errors before they happen and makes development smoother. It has built-in features like automatic validation and security guards that handle common tasks without extra coding. The framework naturally connects with our PostgreSQL database through TypeORM, making database operations simple.

### 4. Frontend Architecture: React
I chose React with modern functional components and hooks because it makes building reusable UI pieces easy and handles real-time updates smoothly when people check in. React connects easily with device cameras for QR code scanning and manages the app's state efficiently as check-in numbers change throughout the event. 

### 5. QR Code Strategy
System generate QR codes on the server and scan them on the client side for better security and reliability. The QR codes are stored as Base64 data URLs so they display instantly without needing separate image files. Each QR code contains the ticket reference number, which the system uses to look up the full ticket details. All QR codes are validated on the server before allowing check-in to prevent fake or tampered codes from working.

### 6. API Design
I have built a simple REST API with clear endpoints: GET /tickets to fetch all tickets for the dashboard, and POST /tickets/check-in to process check-ins with validation.

### 7. Security Considerations
I implemented basic security measures including automatic input validation to prevent bad data from entering the system, database constraints to maintain data integrity, and UUIDs that can't be guessed to access tickets.
