import sqlite3
from pathlib import Path

from flask import Flask, current_app, g, render_template

BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = BASE_DIR / "app.db"


def create_app() -> Flask:
    app = Flask(__name__, template_folder="templates", static_folder="static")
    app.config["DATABASE"] = DATABASE_PATH

    @app.route("/")
    def index():
        db = get_db()
        row = db.execute(
            "SELECT COUNT(*) AS total FROM sqlite_master WHERE type = 'table'"
        ).fetchone()
        total_tables = row["total"] if row else 0
        return render_template(
            "index.html",
            db_path=app.config["DATABASE"],
            total_tables=total_tables,
        )

    app.teardown_appcontext(close_db)
    return app


def get_db() -> sqlite3.Connection:
    if "db" not in g:
        db = sqlite3.connect(current_app.config["DATABASE"])
        db.row_factory = sqlite3.Row
        g.db = db
    return g.db


def close_db(_error=None) -> None:
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db() -> None:
    conn = sqlite3.connect(DATABASE_PATH)
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS images (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
        """
    )
    conn.commit()
    conn.close()


if __name__ == "__main__":
    init_db()
    app = create_app()
    app.run(debug=True)
