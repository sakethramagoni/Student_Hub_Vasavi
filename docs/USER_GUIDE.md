# Students Hub - User Guide & Feature Overview

## 🎓 Welcome to Students Hub

Students Hub is a modern platform for Vasavi College students to connect, collaborate, and grow. This guide walks you through all features and how to use them.

---

## 🏠 Home Page

**URL:** `/` (default page)

### What You'll See:
- 🏢 Vasavi College branding with logo
- 📝 Platform tagline: "Connect, Collaborate & Grow"
- Two main action buttons

### Actions:
- **Sign In** - Log in with existing account
- **Sign Up** - Create a new account
- Footer with copyright information

**Tip:** If you're already logged in, you'll be taken to your dashboard automatically.

---

## 📝 Registration (Sign Up)

**URL:** `/register`

### Step-by-Step Registration:

#### 1. **Basic Information**
- **Full Name** (Required) - Your full name as you want it displayed
- **College ID** (Required, 10 digits) - Your official college ID number
- **Email Address** (Required) - Valid email for account recovery
- **Branch** (Required) - Select your branch of engineering

#### 2. **Contact Information**
- **Mobile Number** (Required, 10 digits) - Call sign for contact
  - *Note:* Girls can use a fake number for privacy
- **LinkedIn** (Optional) - Your LinkedIn profile URL
- **GitHub** (Optional) - Your GitHub profile URL

#### 3. **Skills & Password**
- **Skills** (Required, comma-separated) - List your technical skills
  - Example: "React, Node.js, MongoDB, Python"
- **Password** (Required, minimum 6 characters) - Create a strong password
- **Confirm Password** (Required) - Re-enter your password to confirm

### Validation Rules:
✓ All required fields must be filled
✓ College ID must be exactly 10 digits
✓ Mobile number must be exactly 10 digits
✓ Password must be at least 6 characters
✓ Passwords must match
✓ Email must be valid format

### After Registration:
1. Account is created immediately
2. Success message appears (toast notification)
3. You're redirected to the Login page
4. Log in with your email and new password

---

## 🔐 Login

**URL:** `/login`

### Login Process:
1. Enter your **Email Address**
2. Enter your **Password**
3. Click **Sign In** button

### After Successful Login:
- Token is saved to your browser
- You're redirected to your Dashboard
- Your session is active on this browser

### Forgot Password:
- Click **"Forgot password?"** link
- Enter your email address
- Follow the recovery instructions

### Login Tips:
- Use the email you registered with
- Password is case-sensitive
- If you forget your password, use the recovery option
- Check your email spam folder if recovery emails don't arrive

---

## 📚 Explore Courses

**URL:** `/courses`

### Available Learning Paths:

#### 1. 🌐 **Web Development**
- **Duration:** 12 weeks
- **Level:** Beginner to Advanced
- **What You'll Learn:** 
  - HTML, CSS for web design
  - JavaScript for interactivity
  - React.js for modern frontends
  - Express.js and Node.js for backend
- **Who Should Enroll:** Anyone wanting to build full websites

#### 2. 💻 **Programming Languages**
- **Duration:** 10 weeks
- **Level:** Beginner
- **What You'll Learn:**
  - Java fundamentals
  - Python programming
  - C++ and C basics
  - Data Structures and Algorithms
- **Who Should Enroll:** Students new to programming

#### 3. 📊 **Data Science & Machine Learning**
- **Duration:** 14 weeks
- **Level:** Intermediate to Advanced
- **What You'll Learn:**
  - Machine Learning algorithms
  - Data analysis with Pandas & Numpy
  - Working with databases (MySQL)
  - Building predictive models
- **Who Should Enroll:** Data enthusiasts and future data scientists

#### 4. ⚙️ **Backend Development**
- **Duration:** 11 weeks
- **Level:** Intermediate
- **What You'll Learn:**
  - Server-side programming with Node.js
  - Express.js framework
  - Database design with MongoDB
  - Flask and Django frameworks
- **Who Should Enroll:** Developers wanting to build powerful backends

#### 5. 🛠️ **Developer Tools & DevOps**
- **Duration:** 8 weeks
- **Level:** Beginner to Intermediate
- **What You'll Learn:**
  - Version control with Git & GitHub
  - Linux command line
  - Database fundamentals
  - Cloud deployment (Firebase)
- **Who Should Enroll:** Developers wanting professional workflows

#### 6. 🚀 **Full Stack Development**
- **Duration:** 16 weeks
- **Level:** Advanced
- **What You'll Learn:**
  - Complete MERN Stack (MongoDB, Express, React, Node)
  - Next.js for advanced React
  - React Native for mobile apps
  - Deployment and DevOps
- **Who Should Enroll:** Those wanting to build complete applications

### Course Features:
- 📖 Click **"View Course"** to access materials
- 🔖 See all topics covered (badges)
- ⏱️ Check estimated duration
- 📊 Know difficulty level before starting

---

## 👤 Your Profile

**URL:** `/myprofile` (After login)

### Profile Sections:

#### 1. **Profile Information**
View and access:
- Your name and email
- College ID and branch
- Registration date

#### 2. **Edit Your Information**
Update:
- Your skills (comma-separated)
- Professional description/bio
- GitHub profile link
- LinkedIn profile link

**Action Button:** Click "Update" to save changes
**Feedback:** Success toast appears when saved

#### 3. **Your Projects**
- View all your projects
- Add new projects
- Delete projects
- Details: Project name, description, technologies used

#### 4. **Your Reviews**
- See reviews from other students
- Delete your own reviews
- Reply to feedback

#### 5. **Messages**
- View messages from others
- Send messages to peers
- Reply to conversations

---

## 🔍 Student Network & Dashboard

**URL:** `/dashboard` (After login)

### What You Can Do:

#### 1. **Search & Filter**
Search for other students by:
- 📍 College ID
- 📧 Email address
- 🛠️ Skills (e.g., "React", "Python")
- 🏛️ Branch (CSE, IT, ECE, etc.)

**How to Search:**
1. Type in the search box
2. Click "Search" button
3. Results filter in real-time

#### 2. **View Student Profiles**
- Click on any student card to see:
  - Full name and college ID
  - Skills and bio
  - Branch and year
  - GitHub and LinkedIn links
  - Send them a message

#### 3. **Recommended Peers**
- System suggests students you might want to connect with
- Based on similar skills and interests
- Click to view their full profile

#### 4. **Connect with Peers**
- View all connected students
- Find project partners
- Collaborate on ideas

---

## 💬 Notifications & Messages

### Toast Notifications

You'll see **toast notifications** (small messages) for:

| Type | Color | When |
|------|-------|------|
| ✅ Success | Green | Action completed successfully |
| ❌ Error | Red | Something went wrong |
| ⚠️ Warning | Orange | Minor issue or confirmation needed |
| ℹ️ Info | Blue | Informational message |

**Features:**
- Auto-closes after 3 seconds
- Can manually close with ✕ button
- Multiple notifications stack vertically
- Non-blocking (you can keep using the app)

### Message System
- 📨 Send direct messages to peers
- 💬 Reply to conversations
- 📮 View all message threads
- 🔔 Optional email notifications

---

## ⚙️ Settings & Account Management

### Change Password
- Go to Settings (if available in your profile area)
- Enter old password
- Create new password
- Confirm new password

### Update Email
- Go to Account Settings
- Verify with current password
- Enter new email address
- Confirm via email verification link

### Logout
- Click your profile menu
- Select "Logout"
- Session ends, token is cleared

### Delete Account
- Only available in Settings
- This action is permanent
- All your data will be deleted

---

## 🎯 Best Practices & Tips

### Security Tips:
✅ Use a strong password (mix of letters, numbers, symbols)
✅ Don't share your password with anyone
✅ Log out on public computers
✅ Update your profile regularly
✅ Report suspicious activity

### Quality Profile Tips:
✅ Use a professional profile picture
✅ Write a clear bio about yourself
✅ List relevant skills accurately
✅ Keep LinkedIn/GitHub links updated
✅ Respond to messages promptly

### Collaboration Tips:
✅ Search for students with complementary skills
✅ Attend meetups and workshops
✅ Share your projects for feedback
✅ Give constructive reviews to peers
✅ Join interest-based groups

---

## 🐛 Troubleshooting

### "Page Not Found" Error
- Check the URL spelling
- Refresh the page
- Try going back to home page

### "Invalid Email or Password"
- Verify email is correct
- Check caps lock is off
- Use "Forgot Password" if unsure

### "Token Expired"
- Your session expired
- Log in again to continue
- You'll be redirected to login page

### "Form Won't Submit"
- Check all required fields (*) are filled
- Verify field formats (email, phone number)
- Look for error messages in red
- Try a different browser

### "Can't See My Profile"
- Log out and log back in
- Clear browser cache
- Try incognito/private mode
- Contact support if issue persists

### "Messages Not Updating"
- Refresh the page
- Check your internet connection
- Try reloading the browser tab
- Restart your browser

---

## 📞 Getting Help

### In-App Help:
- Look for ❓ icons on pages
- Hover over labels for descriptions
- Check error messages carefully

### Contact Support:
- **Email:** support@studentshub.com (if available)
- **Contact Form:** Go to Contact page
- **Phone:** See top contact info

### Report a Bug:
- Note what you were doing
- Note the error message
- Include your browser and device info
- Send to support team

---

## 🎉 Getting Started Now!

1. **Already have an account?**
   - Go to `/login`
   - Enter credentials
   - Start exploring!

2. **New to Students Hub?**
   - Go to `/register`
   - Fill out your profile
   - Log in with new credentials
   - Join the community!

3. **Just browsing?**
   - Check `/courses` to see learning paths
   - Read project updates
   - Explore without account (limited features)

---

## 📱 Mobile App Experience

### Mobile-Friendly Features:
✅ Fully responsive design
✅ Works on all phone sizes
✅ Touch-optimized buttons
✅ Fast loading on mobile data
✅ Offline capability for some features

### Tips for Mobile:
- Use landscape mode for better layout
- Tap to open full student profiles
- Swipe to navigate between sections
- Portrait mode is fully supported

---

## 🔒 Privacy & Data Protection

### Your Privacy:
- Your email is private (not shown publicly)
- Phone number only shown to people you connect with
- Profile is searchable but data is protected
- You control what's visible to others

### Data Usage:
- We don't sell your data
- Information used only for platform functionality
- Regular security updates
- GDPR compliant (where applicable)

---

## 🎓 Feature Highlights

### Why Students Choose Students Hub:

1. **🌐 Connect with Peers** - Build your network
2. **📚 Learn Together** - Access structured learning paths
3. **💼 Find Opportunities** - Discover internships and projects
4. **🤝 Collaborate** - Find project partners
5. **📈 Grow Professionally** - Build portfolio and skills
6. **🚀 Launch Your Career** - Connect with alumni and mentors

---

## Version & Updates

**Current Version:** 2.0
**Last Updated:** 2024
**Status:** Active Development

---

**Welcome to Students Hub! 🎉**

We hope you enjoy connecting and collaborating with your peers. Happy learning!
