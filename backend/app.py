from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash
from pathlib import Path

app = Flask(__name__)
CORS(app)

DATABASE = Path(__file__).resolve().parent / "instagram.db"

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    name = data.get('name', username) # Niba nta name itanzwe, dukoresha username

    if not username or not password:
        return jsonify({"error": "Uzuza username na password"}), 400

    hashed = generate_password_hash(password)
    conn = get_db()
    try:
        conn.execute(
            "INSERT INTO users (name, username, password) VALUES (?, ?, ?)",
            (name, username, hashed)
        )
        conn.commit()
        return jsonify({"message": "Kwiyandikisha byagenze neza!"}), 201
    except sqlite3.IntegrityError:
        return jsonify({"error": "Username isanzweho"}), 400
    finally:
        conn.close()

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    conn = get_db()
    user = conn.execute(
        "SELECT * FROM users WHERE username = ?", (username,)
    ).fetchone()
    conn.close()

    if user and check_password_hash(user['password'], password):
        return jsonify({
            "message": "Kwinjira byagenze neza",
            "user_id": user['id'],
            "username": user['username']
        }), 200
    return jsonify({"error": "Username cyangwa password si byo"}), 401

if __name__ == '__main__':
    app.run(debug=True, port=5000)