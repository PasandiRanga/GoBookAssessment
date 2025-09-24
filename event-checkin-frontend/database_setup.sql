
-- 1. Create the database (if it doesn't exist)
CREATE DATABASE eventdb;

-- Connect to the new database
\c eventdb;

-- 2. CREATE TABLES

-- Create ticket_type enum
CREATE TYPE ticket_type_enum AS ENUM ('VIP', 'Standard', 'Student');

-- Create tickets table
CREATE TABLE ticket (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "ticketReference" VARCHAR(255) UNIQUE NOT NULL,
    "ticketType" ticket_type_enum NOT NULL,
    "qrCode" TEXT NOT NULL,
    "isCheckedIn" BOOLEAN DEFAULT FALSE,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create check_in_log table
CREATE TABLE check_in_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "ticketId" UUID NOT NULL,
    "checkedInAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "checkedInBy" VARCHAR(255),
    FOREIGN KEY ("ticketId") REFERENCES ticket(id) ON DELETE CASCADE
);

-- 3. CREATE INDEXES FOR PERFORMANCE
CREATE INDEX idx_ticket_reference ON ticket("ticketReference");
CREATE INDEX idx_ticket_type ON ticket("ticketType");
CREATE INDEX idx_ticket_checkin_status ON ticket("isCheckedIn");
CREATE INDEX idx_checkin_timestamp ON check_in_log("checkedInAt");
CREATE INDEX idx_checkin_ticket_id ON check_in_log("ticketId");

-- 4. INSERT SAMPLE DATA

INSERT INTO ticket ("ticketReference", "ticketType", "qrCode", "isCheckedIn") VALUES
('VIP001', 'VIP', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('VIP002', 'VIP', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('VIP003', 'VIP', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false);

INSERT INTO ticket ("ticketReference", "ticketType", "qrCode", "isCheckedIn") VALUES
('STD001', 'Standard', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STD002', 'Standard', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STD003', 'Standard', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STD004', 'Standard', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STD005', 'Standard', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STD006', 'Standard', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false);

INSERT INTO ticket ("ticketReference", "ticketType", "qrCode", "isCheckedIn") VALUES
('STU001', 'Student', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STU002', 'Student', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STU003', 'Student', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ9pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STU004', 'Student', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STU005', 'Student', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false),
('STU006', 'Student', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKQElEQVR4Xu3d0W7bMAyEUf//p+2FLQRoE1uSZVIiZ+pcXKR1nHk4JCXbeX19fX39x38IQOCtgR8QgxcC7w1AxAmBEwYgYjhC4J0BiDghcMIARAwHZqUwIB8j4DGkiQ==', false);

UPDATE ticket SET "isCheckedIn" = true WHERE "ticketReference" IN ('VIP001', 'STD001', 'STD003', 'STU002', 'STU004');

INSERT INTO check_in_log ("ticketId", "checkedInBy")
SELECT id, 'System' 
FROM ticket 
WHERE "ticketReference" IN ('VIP001', 'STD001', 'STD003', 'STU002', 'STU004');

COMMIT;