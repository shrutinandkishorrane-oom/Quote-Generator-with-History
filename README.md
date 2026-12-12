# QuoteFlow – Quote Generator with History

## Introduction
QuoteFlow is a web-based Quote Generator application built using Python Flask, HTML, CSS, JavaScript, and SQLite. It fetches random quotes from an external API and saves previously fetched quotes in a local database.

Users can generate new quotes, view recent quote history, and copy quotes easily.

## Screenshot

![QuoteFlow Application](quoteflow-screenshot.png)

## Technologies Used
- Python
- Flask
- HTML5
- CSS3
- JavaScript
- SQLite
- Requests library
- DummyJSON Quotes API

## Features
- Fetches random quotes from an external API.
- Displays the quote and author.
- Stores quote history using SQLite.
- Displays the latest 10 unique quotes.
- Prevents duplicate entries.
- Handles API errors with friendly messages.
- Uses a 5-second API timeout.
- Preserves saved history when the API fails.
- Provides a responsive and interactive interface.

## Setup Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/shrutinandkishorrane-oom/Quote-Generator-with-History.git
   ```

2. Open the project folder:

   ```bash
   cd Quote-Generator-with-History/starter
   ```

3. Create a virtual environment:

   ```bash
   python -m venv .venv
   ```

4. Activate the environment on Windows:

   ```powershell
   .venv\Scripts\activate
   ```

5. Install the required packages:

   ```bash
   pip install -r requirements.txt
   ```

6. Start the Flask application:

   ```bash
   python app.py
   ```

7. Open the application in your browser:

   `http://127.0.0.1:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/quote` | Fetches a new random quote |
| GET | `/api/history` | Returns the latest 10 saved quotes |

## Error Handling
- Uses a 5-second timeout for API requests.
- Checks HTTP response status.
- Handles request errors and invalid JSON responses.
- Returns a friendly error message when the API is unavailable.
- Preserves previously saved quote history.

## Database
The application uses SQLite to store quote history.

- Table: `history`
- Stores quote text, author, and fetch time.
- Uses a UNIQUE constraint on quote text and author.
- Uses `INSERT OR IGNORE` to prevent duplicates.

## Testing
The project includes a practice API (`mock_quotes_api.py`) for testing different situations.

See `test_plan.md` for the test instructions.

**Record only tests that you have actually run successfully:**
- Normal quote fetching
- API failure handling
- Timeout handling
- Duplicate prevention
- Invalid JSON handling
- History persistence
- Maximum 10 history entries

## Project Structure

```text
Quote-Generator-with-History/
├── mock_quotes_api.py
├── api_notes.md
├── no_duplicates.md
├── test_plan.md
├── timeouts_and_errors.md
└── starter/
    ├── app.py
    ├── requirements.txt
    └── static/
        ├── index.html
        ├── style.css
        └── app.js
```

## Learning Outcomes
- Learned how to build a Flask web application.
- Practiced connecting a backend to an external API.
- Learned API error handling and timeouts.
- Practiced storing data using SQLite.
- Learned how to prevent duplicate database entries.
- Practiced frontend and backend integration.

## Credits
- Quotes API: [DummyJSON](https://dummyjson.com/)
- Developed as part of the VirtualWorks Full Stack Development Task 4.
## Screenshot

![QuoteFlow Application](quoteflow-screenshot.png)