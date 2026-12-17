/*
  זה הקובץ היחיד שצריך לערוך כדי לעדכן את האתר.

  כללים:
  1. כל טקסט נמצא בין שני גרשיים: "כך"
  2. אסור לכתוב גרשיים בתוך הטקסט עצמו. אפשר לכתוב גרש בודד: ז'אנר
  3. אחרי כל פריט ברשימה יש פסיק.
  4. מילה שמוקפת ב-` ` מוצגת באתר כקוד: `Songs`
  5. התגית (badge) היא הטקסט הקטן ליד הכותרת. hot: true צובע אותה בכתום.
  6. כפתור שהקישור שלו ריק (link: "") מוצג באתר כ"בקרוב".

  סוגי כפתורים (kind):
  book = מדריך או דף הסבר,  code = קוד,  task = מטלה,  quiz = מבדק,  slides = מצגת
*/

const SITE = {

  // ---------- השיעור שמופיע בראש האתר ----------
  current: {
    date: "17/12/2026",
    title: "טבלה ראשונה ב-MySQL",
    text: "בונים מסד נתונים וטבלה, מוסיפים שורות ושולפים אותן עם `SELECT`.",
    homework: "לסיים את הטבלה המרכזית של הפרויקט האישי, עם 5 שורות ו-3 שאילתות.",
    buttons: [
      { text: "לדף השיעור", link: "Lessons/Lesson_SQL_1.html", kind: "book" },
      { text: "מצגת", link: "Slides/DB_Concepts.html", kind: "slides" },
    ],
  },

  // ---------- יחידות הלימוד ----------
  units: [
    {
      title: "חזרה על Blazor",
      badge: "הסתיימה",
      points: [
        "כתיבת דף עם Razor, תנאים ולולאות.",
        "קלט מהמשתמש עם `@bind` וטיפול בלחיצות.",
        "מעבר בין דפים ופרמטר בכתובת.",
      ],
      buttons: [
        { text: "מדריך", link: "Units/Unit1_Blazor_Review.html", kind: "book" },
      ],
    },
    {
      title: "בסיס נתונים MySQL ושפת SQL",
      badge: "לומדים עכשיו",
      hot: true,
      points: [
        "יצירת מסד נתונים וטבלאות, כולל טבלת משתמשים.",
        "הוספה, עדכון ומחיקה של שורות.",
        "שאילתות עם סינון, מיון וחיבור בין טבלאות.",
      ],
      buttons: [
        { text: "שיעור 1", link: "Lessons/Lesson_SQL_1.html", kind: "book" },
        { text: "מצגת", link: "Slides/DB_Concepts.html", kind: "slides" },
        { text: "מטלה", link: "Assignments/DB_Assignment.html", kind: "task" },
      ],
    },
    {
      title: "מחלקה פשוטה ונתונים מהמסד",
      points: [
        "מחלקת `Song` שמתאימה לטבלה.",
        "שליפת השורות מהמסד לרשימה.",
        "הצגת הרשימה בדף באתר.",
      ],
      buttons: [
        { text: "מדריך", link: "", kind: "book" },
      ],
    },
    {
      title: "שירות API באותו פרויקט",
      points: [
        "קבלת נתונים בכתובת שמחזירה JSON.",
        "הוספה, עדכון ומחיקה דרך ה-API.",
        "הדפים מקבלים נתונים רק מה-API.",
      ],
      buttons: [
        { text: "מדריך", link: "", kind: "book" },
      ],
    },
    {
      title: "הרשמה וכניסה",
      points: [
        "דף הרשמה ששומר משתמש חדש.",
        "דף כניסה עם שם משתמש וסיסמה.",
        "האתר זוכר מי מחובר.",
      ],
      buttons: [
        { text: "מדריך", link: "", kind: "book" },
      ],
    },
    {
      title: "דפי ניהול",
      points: [
        "טבלה שמציגה את כל הפריטים.",
        "טופס להוספה ולעריכה.",
        "מחיקה מתוך האתר.",
      ],
      buttons: [
        { text: "מדריך", link: "", kind: "book" },
      ],
    },
  ],

  // ---------- שיעורים. שיעור חדש מוסיפים בראש הרשימה ----------
  lessons: [
    {
      title: "טבלה ראשונה ב-MySQL",
      badge: "17/12/2026",
      text: "`CREATE TABLE`, `INSERT` ו-`SELECT` עם סינון ומיון",
      buttons: [
        { text: "לדף השיעור", link: "Lessons/Lesson_SQL_1.html", kind: "book" },
        { text: "מצגת", link: "Slides/DB_Concepts.html", kind: "slides" },
      ],
    },
  ],

  // ---------- נספחים ----------
  appendices: [
    {
      title: "קישור נתונים (Binding)",
      badge: "יחידה 1",
      text: "מה זה, מה עשו לפני כן, ואיך עובדים עם `@bind`",
      buttons: [
        { text: "לנספח", link: "Appendices/Binding.html", kind: "book" },
      ],
    },
    {
      title: "עיצוב עם Bootstrap",
      badge: "יחידה 1",
      text: "כפתורים, טפסים, כרטיסים, טבלאות ואתר בעברית מימין לשמאל",
      buttons: [
        { text: "לנספח", link: "Appendices/Bootstrap.html", kind: "book" },
      ],
    },
  ],
};
