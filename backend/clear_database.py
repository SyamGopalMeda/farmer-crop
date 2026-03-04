"""
Clear all database data. Run this with the backend STOPPED.
Tables will be recreated automatically when you start the backend again.
"""
import os
import sys

db_path = os.path.join(os.path.dirname(__file__), "crop_advisory.db")

if os.path.exists(db_path):
    try:
        os.remove(db_path)
        print("Database cleared successfully.")
        print("Start the backend again - fresh tables will be created.")
    except PermissionError:
        print("ERROR: Cannot delete database - backend is still running.")
        print("Stop the backend (Ctrl+C in the backend window), then run this again.")
        sys.exit(1)
else:
    print("No database file found. Nothing to clear.")
