import aiosqlite
import json
from typing import Dict, Any, List

DB_PATH = "scans.sqlite"

async def init_db():
    async with aiosqlite.connect(DB_PATH) as db:
        await db.execute('''
            CREATE TABLE IF NOT EXISTS scans (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                target TEXT NOT NULL,
                scan_type TEXT NOT NULL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                results_json TEXT NOT NULL,
                vuln_count INTEGER DEFAULT 0,
                max_severity TEXT DEFAULT 'info'
            )
        ''')
        await db.commit()

async def save_scan(target: str, scan_type: str, results: Dict[str, Any], vuln_count: int, max_severity: str) -> int:
    async with aiosqlite.connect(DB_PATH) as db:
        cursor = await db.execute(
            'INSERT INTO scans (target, scan_type, results_json, vuln_count, max_severity) VALUES (?, ?, ?, ?, ?)',
            (target, scan_type, json.dumps(results), vuln_count, max_severity)
        )
        await db.commit()
        return cursor.lastrowid

async def get_history() -> List[Dict[str, Any]]:
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        cursor = await db.execute('SELECT id, target, scan_type, timestamp, vuln_count, max_severity FROM scans ORDER BY timestamp DESC LIMIT 100')
        rows = await cursor.fetchall()
        return [dict(row) for row in rows]
