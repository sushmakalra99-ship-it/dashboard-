import pyodbc
from .config import settings


class Database:
    def __init__(self):
        self.conn = None

    def connect(self):
        if not self.conn:
            self.conn = pyodbc.connect(settings.DB_CONNECTION_STRING)
        return self.conn

    def fetch_all(self, query, params=()):
        conn = self.connect()
        cursor = conn.cursor()
        cursor.execute(query, params)

        columns = [column[0] for column in cursor.description]
        rows = cursor.fetchall()

        result = []
        for row in rows:
            result.append(dict(zip(columns, row)))

        return result


db = Database()
