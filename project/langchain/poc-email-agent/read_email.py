# email_reader.py
import imaplib
import email
from email.header import decode_header

def fetch_unread_emails(imap_user, imap_pass, imap_server="imap.gmail.com"):
    mail = imaplib.IMAP4_SSL(imap_server)
    mail.login(imap_user, imap_pass)
    mail.select("inbox")
    
    status, messages = mail.search(None, 'UNSEEN')
    email_ids = messages[0].split()
    emails = []

    for eid in email_ids:
        res, msg = mail.fetch(eid, "(RFC822)")
        for response in msg:
            if isinstance(response, tuple):
                msg = email.message_from_bytes(response[1])
                subject, encoding = decode_header(msg["Subject"])[0]
                if isinstance(subject, bytes):
                    subject = subject.decode(encoding or "utf-8")
                from_ = msg.get("From")
                body = ""
                if msg.is_multipart():
                    for part in msg.walk():
                        if part.get_content_type() == "text/plain":
                            body = part.get_payload(decode=True).decode()
                            break
                else:
                    body = msg.get_payload(decode=True).decode()
                emails.append({
                    "from": from_,
                    "subject": subject,
                    "body": body
                })
    mail.logout()
    return emails
