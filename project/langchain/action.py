def perform_action(sentiment: str, email):
    if "Positive" in sentiment:
        print(f"✅ Logging positive email from {email['from']}")
        # You could send a thank-you email, log to DB, etc.
    elif "Negative" in sentiment:
        print(f"⚠️ Alert! Negative email from {email['from']}")
        # You might forward to support or notify someone
    else:
        print(f"📥 Neutral email from {email['from']} archived.")
