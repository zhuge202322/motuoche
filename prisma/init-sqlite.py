import sqlite3
from pathlib import Path

root = Path(__file__).resolve().parents[1]
db_path = root / "prisma" / "dev.db"
sql_path = root / "prisma" / "init.sql"

db_path.parent.mkdir(parents=True, exist_ok=True)

with sqlite3.connect(db_path) as conn:
    conn.execute("PRAGMA foreign_keys = ON")
    conn.executescript(sql_path.read_text(encoding="utf-8"))

print(f"Initialized SQLite database at {db_path}")
