# Outlook Desktop App

אפליקציה מקומית שמאזינה לבקשות מה-Backend ופותחת טיוטות ב-Outlook.

## דרישות

- Windows OS
- .NET 8.0 SDK
- Microsoft Outlook (2016/2019/365)

## התקנה

```powershell
dotnet restore
dotnet build
```

## הרצה

```powershell
dotnet run
```

## איך זה עובד?

1. האפליקציה מבצעת polling כל 2 שניות לשרת Backend
2. כשיש בקשה חדשה - היא מורידה את הנתונים
3. פותחת את Outlook באמצעות COM Automation
4. יוצרת טיוטת מייל לכל נמען
5. מצרפת קבצים במידת הצורך
6. מסמנת את הבקשה כמעובדת

## הערות

- האפליקציה חייבת לרוץ במקביל לשרת Backend
- Outlook חייב להיות מותקן במחשב
- הקבצים נשמרים זמנית ב-Temp ונמחקים אוטומטית
