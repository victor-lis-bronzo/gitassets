@echo off
setlocal enabledelayedexpansion

if exist .env (
    echo Loading variables from .env...
    for /f "usebackq tokens=1* delims==" %%a in (".env") do (
        set line=%%a
        if not "!line:~0,1!"=="#" (
            set "key=%%a"
            set "value=%%b"
            REM Remove quotes if present
            set "value=!value:"=!"
            set "!key!=!value!"
        )
    )
) else (
    echo Warning: .env file not found. Using default/hardcoded values or environment variables might fail.
)

if exist backup_gitcards.dump (
    echo Restoring database from backup_gitcards.dump...
    
    if not defined POSTGRES_USER set POSTGRES_USER=victorlisbro
    if not defined POSTGRES_DB set POSTGRES_DB=gitcards
    
    echo User: !POSTGRES_USER!
    echo Database: !POSTGRES_DB!

    type backup_gitcards.dump | docker exec -i -e PGPASSWORD="!POSTGRES_PASSWORD!" gitcards_postgres_db pg_restore -U !POSTGRES_USER! -d !POSTGRES_DB! --clean --if-exists
    echo Restore complete.
) else (
    echo Error: backup_gitcards.dump not found.
)
pause