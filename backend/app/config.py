import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    DB_CONNECTION_STRING = os.getenv(
        "DB_CONNECTION_STRING",
        "DRIVER={ODBC Driver 18 for SQL Server};SERVER=localhost;DATABASE=ACC;Trusted_Connection=yes;TrustServerCertificate=yes;"
    )

    DEFAULT_PAGE_SIZE = 10


settings = Settings()
