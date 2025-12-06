# 📧 Email Setup Guide - Get Messages in Your Gmail!

## Step 1: Create EmailJS Account (FREE)
1. Go to: https://www.emailjs.com/
2. Click "Sign Up" 
3. Use your Gmail account to sign up

## Step 2: Create Email Service
1. In EmailJS dashboard, click "Email Services"
2. Click "Add New Service"
3. Choose "Gmail"
4. Click "Connect Account" and login with your Gmail
5. Copy the **Service ID** (looks like: service_xxxxxxx)

## Step 3: Create Email Template
1. Click "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Subject:** New Portfolio Contact from {{from_name}}

**Content:**
```
You have a new message from your portfolio!

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Sent from your portfolio contact form
```

4. Save and copy the **Template ID** (looks like: template_xxxxxxx)

## Step 4: Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key** (looks like: user_xxxxxxxxxxxxxxx)

## Step 5: Update Your Code
Replace these in Contact.jsx:
- `'service_portfolio'` → Your Service ID
- `'template_contact'` → Your Template ID  
- `'YOUR_PUBLIC_KEY'` → Your Public Key

## Step 6: Test!
Fill out your contact form - you should get an email in your Gmail inbox!

## 🎉 Result:
Every contact form submission will send an email directly to bethelehemfetene@gmail.com!