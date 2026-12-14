# Judy Instagram 📸✨

**Judy Instagram** ni urubuga rw'imibereho n'itumanaho (Social Media Platform) ryakuwe ku gasozi ka Instagram, ryakozwe muri **Dark Mode** nziza cyane. Rifite frontend ikoresha React + Vite na backend ikoresha Python Flask na SQLite database.

---

## 🚀 Features (Ibikorwa)

- 🔐 **Authentication**: Kwiyandikisha (Register), Kwinjira (Login), no Gusohoka (Logout) ukoresheje password hashing.
- 👤 **Profile**: Kureba no guhindura profile (bio, amafoto, n'izindi).
- 📸 **Posts**: Gupostisha amafoto, kuyerekana muri Grid, no kuyisubiza (caption).
- ❤️ **Likes, Comments & Followers**: Gukunda posts, gutanga ibitekerezo, no gukurikira abandi (backed by database tables).
- 💬 **Messages**: Uburyo bwo kohereza no kwakira ubutumwa hagati y'abakoresha.
- 📖 **Stories**: Gushyiraho stories zifite igihe gishira (expiration).
- 🌙 **Dark Mode Design**: UI yihariye ikoresheje Dark Mode kuri buri page.
- 📱 **Responsive**: Ikorera kuri mudasobwa (desktop) na telefone (mobile).

---

## 🛠️ Technologies

| Igice | Ibyakoreshejwe |
| :--- | :--- |
| **Frontend** | React (Vite), React Router DOM, HTML5, CSS3 |
| **Backend** | Python 3, Flask, Flask-CORS |
| **Database** | SQLite (`instagram.db`) |
| **Security** | Werkzeug Password Hashing |
| **Version Control** | Git & GitHub |

---

## 📂 Project Structure

```text
judy-instagram/
├── backend/
│   ├── venv/                  # Virtual environment (ntiyinjira muri git)
│   ├── app.py                 # Flask API routes (login, register, etc.)
│   ├── database.py            # SQLite schema & initialization
│   ├── seed.py                # Script yo gushyira umukoresha w'ibanze
│   ├── instagram.db           # SQLite database (ntiyinjira muri git)
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── node_modules/          # (ntiyinjira muri git)
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx      # Page yo kwinjira
│   │   │   ├── Register.jsx   # Page yo kwiyandikisha
│   │   │   └── Home.jsx       # Profile, Posts & Gallery
│   │   ├── App.jsx            # Main app & routing
│   │   ├── App.css            # Dark Mode styles
│   │   └── main.jsx           # Entry point
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
