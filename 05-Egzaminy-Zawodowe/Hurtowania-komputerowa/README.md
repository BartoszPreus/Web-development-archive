# 💻 Hurtownia komputerowa — Egzamin E.14

> Strona hurtowni komputerowej z formularzem wyszukiwania podzespołów po kategorii. Backend PHP łączy się z bazą MySQL i wyświetla produkty (nazwa, opis, cena) dla wybranego typu sprzętu.

---

## 🎯 Funkcjonalność

- **Menu kategorii** — procesory, pamięci RAM, monitory, obudowy, karty graficzne, dyski twarde
- **Formularz wyszukiwania** — pole numeryczne (1–6) do wyboru kategorii
- **Wyniki z bazy danych** — PHP wyświetla nazwę, opis i cenę podzespołów
- **Walidacja** — sprawdzanie poprawności numeru kategorii
- **Layout** — logo, menu boczne, formularz, panel wyników, stopka z kontaktem
- **Kwerendy SQL** — plik z zapytaniami egzaminacyjnymi

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `sklep.php` | Strona z formularzem i backendem |
| `styl1.css` | Arkusz stylów |
| `baza.sql` | Baza danych do importu |
| `kwerendy.txt` | Zapytania SQL egzaminacyjne |
| `komputer.png` | Logo hurtowni |
| `kw1.jpg` – `kw3.jpg` | Screenshoty wyników kwerend |
| `import.png` | Screenshot importu bazy |
| `e14_2019_01_07.pdf` | Arkusz egzaminacyjny E.14 |

## 🛠️ Technologie

- HTML5 + CSS3 — layout wielopanelowy, formularze, listy
- PHP (`mysqli`) — połączenie z MySQL, `query()`, `fetch_assoc()`
- SQL — `SELECT`, `WHERE`, import danych

## ▶️ Uruchomienie

1. Zaimportuj `baza.sql` do phpMyAdmin (baza: `sklep`)
2. Uruchom Apache + MySQL w XAMPP
3. Otwórz `http://localhost/Hurtowania-komputerowa/sklep.php`

---

[⬅️ Powrót do kategorii Egzaminy](../README.md) · [⬅️ Powrót do głównego README](../../README.md)