import sqlite3
from werkzeug.security import generate_password_hash
from database import init_db, DATABASE

# 1. Tangiza database (kora tables niba zitariho)
init_db()

# 2. Shyira umukoresha muri database
connection = sqlite3.connect(DATABASE)
cursor = connection.cursor()

# Password izabikwa mu buryo bwa hash (ntibikwa nk'inyandiko isanzwe)
hashed_password = generate_password_hash("judy123")

try:
    cursor.execute(
        """
        INSERT INTO users (name, username, password, bio)
        VALUES (?, ?, ?, ?)
        """,
        ("Mbabazi Judy", "judy", hashed_password, "Software Engineer & Web Developer")
    )
    connection.commit()
    print("✅ Umukoresha 'judy' yashyizwemo muri database!")
    print("   Username: judy")
    print("   Password: judy123")
except sqlite3.IntegrityError:
    print("⚠️ Umukoresha 'judy' asanzweho muri database (nta kibazo).")
finally:
    connection.close()