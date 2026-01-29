


from email_reader import fetch_unread_emails

EMAIL = "your_email@example.com"
PASSWORD = "your_password"

emails = fetch_unread_emails(EMAIL, PASSWORD)

for email in emails:
    print(f"\n📧 Email from {email['from']} - Subject: {email['subject']}")
    sentiment = classify_email_sentiment(email['body'])
    print(f"🔍 Sentiment: {sentiment}")
    perform_action(sentiment, email)
