# 📰 Portal ogłoszeniowy — Egzamin E.14

> Portal ogłoszeniowy z kategoryzacją (książki, muzyka, filmy), cennikiem ogłoszeń i dynamicznym wyświetlaniem treści z bazy MySQL. Backend PHP pobiera ogłoszenia z bazy `ogloszenia` i wyświetla je z danymi kontaktowymi.

---

## 🎯 Funkcjonalność

- **Kategorie ogłoszeń** — Książki, Muzyka, Filmy
- **Cennik ogłoszeń** — tabela z cenami zależnymi od ilości:
  - 1–10 ogłoszeń: 1 PLN
  - 11–50: 0,80 PLN
  - 51+: 0,60 PLN
  - Bonus: subskrypcja newslettera = upust 0,20 PLN
- **Dynamiczna treść** — PHP pobiera z bazy:
  - ID, tytuł i treść ogłoszenia (tabela `ogloszenie`)
  - Telefon kontaktowy z JOIN (tabela `uzytkownik`)
- **Layout** — baner, panel lewy (kategorie + cennik), panel prawy (ogłoszenia), stopka

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `ogloszenie.php` | Strona portalu z backendem PHP |
| `styll.css` | Arkusz stylów |
| `baza.sql` | Baza danych `ogloszenia` |
| `kwerendy.txt` | Zapytania SQL egzaminacyjne |
| `import.png` | Screenshot importu bazy |
| `ksiazki.jpg` | Grafika kategorii |
| `e14_2018_01_01.pdf` | Arkusz egzaminacyjny E.14 |

## 🛠️ Technologie

- HTML5 + CSS3 — layout wielopanelowy, tabele cennikowe
- PHP (`mysqli`) — `mysqli_connect`, `mysqli_query`, `mysqli_fetch_assoc`, JOIN
- SQL — SELECT z WHERE, JOIN użytkownik ↔ ogłoszenie

## ▶️ Uruchomienie

1. Zaimportuj `baza.sql` do phpMyAdmin (baza: `ogloszenia`)
2. Uruchom Apache + MySQL
3. Otwórz `http://localhost/Portal-ogloszeniowy/ogloszenie.php`

---

[⬅️ Powrót do kategorii Egzaminy](../README.md) · [⬅️ Powrót do głównego README](../../README.md)