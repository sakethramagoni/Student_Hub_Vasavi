# Student Registration Google Form Template

Please create a Google Form with the following questions to collect student registration details. Ensure all fields are marked as **Required**.

## Form Title
**Students Hub Registration**

## Form Description
Please fill out this form to register for the Students Hub. Your account will be activated within 24 hours.

## Questions

1.  **Full Name**
    -   Type: Short answer
    -   Required: Yes

2.  **College ID (Roll Number)**
    -   Type: Short answer
    -   Required: Yes
    -   *Example: 1602-xx-xxx-xxx*

3.  **Email Address**
    -   Type: Short answer
    -   Required: Yes
    -   Validation: Email

4.  **Branch**
    -   Type: Dropdown or Short answer
    -   Options: CSE, IT, ECE, EEE, MECH, CIVIL, etc.
    -   Required: Yes

5.  **Mobile Number**
    -   Type: Short answer
    -   Required: Yes

6.  **GitHub Profile URL**
    -   Type: Short answer
    -   Required: Yes
    -   *If you don't have one, please enter "-"*

7.  **LinkedIn Profile URL**
    -   Type: Short answer
    -   Required: Yes
    -   *If you don't have one, please enter "-"*

8.  **Primary Skill**
    -   Type: Short answer
    -   Required: Yes
    -   *e.g., Java, Python, Web Development*

9.  **Password**
    -   Type: Short answer
    -   Required: Yes
    -   *Create a password for your Students Hub account.*

10. **Confirm Password**
    -   Type: Short answer
    -   Required: Yes
    -   *Re-enter your password to confirm.*

---

## Instructions for Admin

1.  **Create the Form:** Use the details above to create your Google Form.
2.  **Collect Responses:** Share the form link with students.
3.  **Export Data:**
    -   Go to the "Responses" tab in your Google Form.
    -   Click the "Link to Sheets" icon to view responses in Google Sheets.
    -   In Google Sheets, go to **File > Download > Comma Separated Values (.csv)**.
    -   Alternatively, you can save it as a JSON file if you prefer (or use a tool to convert CSV to JSON).
4.  **Import Data:**
    -   Save the exported data as `server/students_data.json` (you might need to convert CSV to JSON first, ensuring the keys match the database schema: `fullname`, `collegeId`, `email`, `branch`, `mobile`, `github`, `linkedin`, `skill`, `password`, `confirmpassword`).
    -   Run the import script: `node server/import_users.js`
