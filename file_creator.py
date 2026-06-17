#!/usr/bin/env python3
"""
file_creator.py

Creates the complete folder structure and all required empty files for the
project-root (judge/roast generator) as specified in the project layout.
"""

from pathlib import Path


def create_structure() -> None:
    """Create all directories and empty files for the project."""
    base = Path("project-root")

    # Directories to create
    directories = [
        base / "public",
        base / "public" / "css",
        base / "public" / "js",
        base / "public" / "js" / "core",
        base / "public" / "js" / "features",
        base / "public" / "js" / "utils",
        base / "public" / "assets",
        base / "public" / "assets" / "images",
        base / "public" / "assets" / "fonts",
        base / "public" / "lib",
        base / "tests",
    ]

    # Files to create (empty)
    files = [
        base / "public" / "index.html",
        base / "public" / "achievements.html",
        base / "public" / "css" / "styles.css",
        base / "public" / "js" / "core" / "app.js",
        base / "public" / "js" / "core" / "analyzer.js",
        base / "public" / "js" / "core" / "roastGenerator.js",
        base / "public" / "js" / "features" / "tts.js",
        base / "public" / "js" / "features" / "executor.js",
        base / "public" / "js" / "features" / "cardGenerator.js",
        base / "public" / "js" / "features" / "history.js",
        base / "public" / "js" / "features" / "achievements.js",
        base / "public" / "js" / "utils" / "helpers.js",
        base / "public" / "js" / "utils" / "patterns.js",
        base / "public" / "js" / "config.js",
        base / "README.md",
        base / "package.json",
        base / ".gitignore",   # we create an empty one; replace with rich content below
    ]

    # Create directories
    for directory in directories:
        directory.mkdir(parents=True, exist_ok=True)
        print(f"Created directory: {directory}")

    # Create empty files
    for file_path in files:
        file_path.touch(exist_ok=True)
        print(f"Created empty file: {file_path}")


if __name__ == "__main__":
    create_structure()