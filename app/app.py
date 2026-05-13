import os
import sqlite3
import random
import requests
import html
from flask import Flask, render_template, request, jsonify

app = Flask(__name__, static_folder='static', static_url_path='/static')

DB_PATH = os.environ.get('DB_PATH', './quiz.db')

# ── Open Trivia DB category map ──────────────────────────────────────────────
OPENTDB_CATEGORIES = {
    'General Knowledge': 9,
    'Books':             10,
    'Film':              11,
    'Music':             12,
    'Musicals & Theatre': 13,
    'Television':        14,
    'Video Games':       15,
    'Board Games':       16,
    'Science & Nature':  17,
    'Computers':         18,
    'Mathematics':       19,
    'Mythology':         20,
    'Sports':            21,
    'Geography':         22,
    'History':           23,
    'Politics':          24,
    'Art':               25,
    'Celebrities':       26,
    'Animals':           27,
    'Vehicles':          28,
    'Comics':            29,
    'Gadgets':           30,
    'Anime & Manga':     31,
    'Cartoon & Animations': 32
}

def init_db():
    db_dir = os.path.dirname(DB_PATH)
    if db_dir:
        os.makedirs(db_dir, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS questions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                category TEXT NOT NULL,
                text TEXT NOT NULL,
                opt_a TEXT NOT NULL,
                opt_b TEXT NOT NULL,
                opt_c TEXT NOT NULL,
                opt_d TEXT NOT NULL,
                answer INTEGER NOT NULL
            )
        ''')
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                coins INTEGER DEFAULT 0,
                score INTEGER DEFAULT 0
            )
        ''')
        conn.commit()

# Initialize DB on startup (works for both Flask dev server and Gunicorn)
init_db()

@app.route('/')
@app.route('/landing')
def landing():
    return render_template('landing.html')

@app.route('/app')
def index():
    return render_template('index.html')

@app.route('/home')
def home():
    return render_template('home.html')

@app.route('/auth')
def auth():
    return render_template('auth.html')

@app.route('/api/questions', methods=['GET'])
def get_questions():
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM questions')
        rows = cursor.fetchall()
        questions = []
        for r in rows:
            questions.append({
                'id': r['id'],
                'category': r['category'],
                'text': r['text'],
                'options': [r['opt_a'], r['opt_b'], r['opt_c'], r['opt_d']],
                'answer': r['answer']
            })
        return jsonify(questions)

@app.route('/api/questions', methods=['POST'])
def add_question():
    data = request.json
    with sqlite3.connect(DB_PATH) as conn:
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO questions (category, text, opt_a, opt_b, opt_c, opt_d, answer)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (
            data['category'], data['text'],
            data['options'][0], data['options'][1], data['options'][2], data['options'][3],
            data['answer']
        ))
        conn.commit()
        return jsonify({'status': 'success', 'id': cursor.lastrowid})

@app.route('/api/questions/<int:id>', methods=['DELETE'])
def delete_question(id):
    with sqlite3.connect(DB_PATH) as conn:
        cursor = conn.cursor()
        cursor.execute('DELETE FROM questions WHERE id = ?', (id,))
        conn.commit()
        return jsonify({'status': 'success'})

@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM users ORDER BY score DESC LIMIT 20')
        rows = cursor.fetchall()
        users = [{'id': r['id'], 'name': r['name'], 'coins': r['coins'], 'score': r['score']} for r in rows]
        return jsonify(users)

# ── Open Trivia DB auto-fetch ─────────────────────────────────────────────────
@app.route('/api/fetch-questions', methods=['POST'])
def fetch_questions():
    """
    Fetches free MCQs from Open Trivia DB (no API key needed) and saves them
    to the local SQLite database.

    Request JSON body:
      { "subject": "Computers", "amount": 10, "difficulty": "medium" }

    Supported subjects: General Knowledge, Science & Nature, Computers,
                        Mathematics, Sports, Geography, History, Animals
    """
    data       = request.json or {}
    subject    = data.get('subject', 'General Knowledge')
    amount     = min(int(data.get('amount', 10)), 50)   # API max is 50
    difficulty = data.get('difficulty', 'medium')       # easy | medium | hard

    category_id = OPENTDB_CATEGORIES.get(subject, 9)

    try:
        resp = requests.get(
            'https://opentdb.com/api.php',
            params={
                'amount':     amount,
                'category':   category_id,
                'difficulty': difficulty,
                'type':       'multiple',
            },
            timeout=10
        )
        resp.raise_for_status()
        payload = resp.json()
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 502

    if payload.get('response_code') != 0:
        codes = {1: 'Not enough questions', 2: 'Invalid parameter',
                 3: 'Token not found',      4: 'Token empty'}
        msg = codes.get(payload['response_code'], 'Unknown API error')
        return jsonify({'status': 'error', 'message': msg}), 400

    saved = 0
    with sqlite3.connect(DB_PATH) as conn:
        cursor = conn.cursor()
        for item in payload['results']:
            # Decode HTML entities (API returns &amp; etc.)
            question_text = html.unescape(item['question'])
            correct       = html.unescape(item['correct_answer'])
            incorrect     = [html.unescape(a) for a in item['incorrect_answers']]

            # Build 4-option list; insert correct answer at a random position
            options    = incorrect[:]          # 3 wrong
            correct_idx = random.randint(0, 3)
            options.insert(correct_idx, correct)

            cursor.execute('''
                INSERT INTO questions (category, text, opt_a, opt_b, opt_c, opt_d, answer)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (subject, question_text,
                  options[0], options[1], options[2], options[3],
                  correct_idx))
            saved += 1
        conn.commit()

    return jsonify({'status': 'success', 'saved': saved, 'subject': subject})

# ── List available subjects for the frontend ──────────────────────────────────
@app.route('/api/subjects', methods=['GET'])
def list_subjects():
    return jsonify(list(OPENTDB_CATEGORIES.keys()))

if __name__ == '__main__':
    init_db()
    app.run(host='0.0.0.0', port=8000, debug=True)
