@echo off
title Building MyGraphicEngineVulkan (CMake + NMake)...

set "PROJECT_DIR=%~dp0"
set "PROJECT_DIR=%PROJECT_DIR:~0,-1%"
set "BUILD_DIR=%PROJECT_DIR%\build"

for /f "usebackq tokens=*" %%i in (`"%ProgramFiles(x86)%\Microsoft Visual Studio\Installer\vswhere.exe" -latest -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath`) do (
    set "VSINSTALL=%%i"
)

if defined VSINSTALL (
    call "%VSINSTALL%\Common7\Tools\VsDevCmd.bat" -arch=x64 -host_arch=x64 >nul 2>&1
)

where cl >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] MSVC cl.exe not found! Open from a Visual Studio Developer Command Prompt or install VS Build Tools.
    pause
    exit /b 1
)

if not exist "%BUILD_DIR%" mkdir "%BUILD_DIR%"
cd /d "%BUILD_DIR%"

if not exist "CMakeCache.txt" (
    cmake "%PROJECT_DIR%" -G "NMake Makefiles" -DCMAKE_BUILD_TYPE=Release -DSDL_CCACHE=OFF -DCMAKE_C_COMPILER_LAUNCHER="" -DCMAKE_CXX_COMPILER_LAUNCHER=""
    if %errorlevel% neq 0 (
        echo [ERROR] CMake configure failed!
        pause
        exit /b 1
    )
)

cmake --build .
if %errorlevel% neq 0 (
    echo [ERROR] BUILD FAILED!
    pause
    exit /b 1
)

echo BUILD COMPLETE! Run: %PROJECT_DIR%\bin\MyGraphicEngineVulkan.exe
pause
