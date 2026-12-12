
import os
import sqlite3
from contextlib import closing
from pathlib import Path

import requests
from flask import Flask, jsonify

# External quotes API
QUOTES_API = os.environ.get(
    "QUOTES_API",
    "https://dummyjson.com/quotes/random"
)

TIMEOUT_SECONDS = 5
DB_PATH = Path(__file__).with_name("quotes.db")

app = Flask(__name__)


# Connect to SQLite database
def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


# Create database table
def init_db():
    with closing(get_db()) as conn, conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                text TEXT NOT NULL,
                author TEXT NOT NULL,
                fetched_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                UNIQUE (text, author)
            )
        """)


# Fetch a random quote from the external API
def fetch_quote():
    response = requests.get(
        QUOTES_API,
        timeout=TIMEOUT_SECONDS
    )

    response.raise_for_status()

    data = response.json()

    if not isinstance(data, dict):
        raise ValueError("Invalid API response format")

    quote_text = data.get("quote")
    author = data.get("author")

    if not isinstance(quote_text, str) or not quote_text.strip():
        raise ValueError("Quote text is missing")

    if not isinstance(author, str) or not author.strip():
        raise ValueError("Quote author is missing")

    return {
        "text": quote_text.strip(),
        "author": author.strip()
    }


# Save quote without creating duplicates
def save_quote(quote):
    with closing(get_db()) as conn, conn:
        cursor = conn.execute(
            """
            INSERT OR IGNORE INTO history (text, author)
            VALUES (?, ?)
            """,
            (quote["text"], quote["author"])
        )

        return cursor.rowcount == 1


# Get the latest saved quotes
def last_quotes(limit=10):
    limit = max(1, min(int(limit), 10))

    with closing(get_db()) as conn:
        rows = conn.execute(
            """
            SELECT id, text, author, fetched_at
            FROM history
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,)
        ).fetchall()

        return [dict(row) for row in rows]


# Homepage
@app.get("/")
def home():
    return app.send_static_file("index.html")


# API: Get a new quote
@app.get("/api/quote")
def new_quote():
    try:
        quote = fetch_quote()

    except (
        requests.RequestException,
        ValueError,
        KeyError,
        TypeError
    ) as err:
        app.logger.warning("Quotes API failed: %s", err)

        return jsonify({
            "error": (
                "Sorry! We couldn't fetch a new quote. "
                "Please try again."
            ),
            "history": last_quotes()
        }), 502

    save_quote(quote)

    return jsonify({
        "quote": quote,
        "history": last_quotes()
    })


# API: Get saved quote history
@app.get("/api/history")
def history():
    return jsonify(last_quotes())


# Initialize database when application starts
init_db()


if __name__ == "__main__":
    app.run(
        debug=True,
        port=int(os.environ.get("PORT", "5000"))
    )
