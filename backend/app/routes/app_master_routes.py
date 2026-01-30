from fastapi import APIRouter
from ..database import db
from ..config import settings

router = APIRouter(prefix="/api/applications", tags=["Applications"])


ALLOWED_SORT_COLUMNS = {
    "Application_ID",
    "Application_Name",
    "Active",
    "Metal_Band",
    "Tower"
}


@router.get("/")
def get_applications(
    search: str = "",
    page: int = 1,
    pageSize: int = settings.DEFAULT_PAGE_SIZE,
    sortBy: str = "Application_ID",
    sortDir: str = "ASC"
):
    # ✅ protect sort column
    if sortBy not in ALLOWED_SORT_COLUMNS:
        sortBy = "Application_ID"

    sortDir = "DESC" if sortDir.upper() == "DESC" else "ASC"

    offset = (page - 1) * pageSize

    query = f"""
        SELECT *
        FROM tbl_Application_Master
        WHERE Application_Name LIKE ?
        ORDER BY {sortBy} {sortDir}
        OFFSET ? ROWS FETCH NEXT ? ROWS ONLY
    """

    params = (f"%{search}%", offset, pageSize)

    return db.fetch_all(query, params)
