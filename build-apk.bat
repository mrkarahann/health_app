@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ========================================
echo    Sağlık Takip - APK Oluşturma
echo ========================================
echo.

echo [1/3] Android projesi oluşturuluyor...
call npx expo prebuild --platform android --clean
if errorlevel 1 (
    echo HATA: Prebuild basarisiz oldu.
    pause
    exit /b 1
)

echo.
echo [2/3] APK derleniyor...
cd android
call gradlew.bat assembleRelease
if errorlevel 1 (
    echo HATA: Gradle build basarisiz.
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo [3/3] APK proje klasorune kopyalaniyor...
if exist "android\app\build\outputs\apk\release\app-release.apk" (
    copy "android\app\build\outputs\apk\release\app-release.apk" "SaglikTakip.apk"
    echo.
    echo ========================================
    echo    BASARILI! SaglikTakip.apk olusturuldu.
    echo ========================================
) else (
    echo HATA: APK dosyasi bulunamadi.
)

echo.
pause
