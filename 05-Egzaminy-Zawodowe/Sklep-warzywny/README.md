# 🥕 Sklep warzywny — Egzamin EE.09

> Internetowy sklep z eko-warzywami wyświetlający produkty z bazy MySQL ze zdjęciami, opisami i cenami. Formularz w stopce pozwala dodawać nowe produkty (CRUD: Create + Read).

---

## 🎯 Funkcjonalność

- **Katalog produktów** — dynamicznie generowany z bazy danych:
  - Zdjęcie produktu
  - Nazwa
  - Opis
  - Ilość na stanie
  - Cena w złotych
- **Dodawanie produktów** — formularz w stopce (nazwa + cena → INSERT INTO)
- **Menu** — warzywa, owoce, soki (link do terapiasokami.pl)
- **Baza danych** — tabele: `produkty`, `rodzaje`, `producenci`

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `sklep.php` | Strona sklepu z PHP backendem |
| `styl2.css` | Arkusz stylów |
| `dane.sql` | Baza danych `dane2` do importu |
| `kwerendy.txt` | Zapytania SQL egzaminacyjne |
| `import.png` | Screenshot importu |
| `kw1.png`, `kw2.png` | Screenshoty kwerend |
| `*.jpg` | Zdjęcia produktów (arbuz, gruszka, marchew, morela, itd.) |
| `ee_09_2021_06_02_SG.pdf` | Arkusz egzaminacyjny EE.09 |

## 🛠️ Technologie

- HTML5 + CSS3 — layout: baner, menu, grid produktów, stopka
- PHP (`mysqli`) — SELECT z WHERE, INSERT INTO z podzapytaniami
- SQL — relacje między tabelami, złożone INSERT

## ▶️ Uruchomienie

1. Zaimportuj `dane.sql` do phpMyAdmin (baza: `dane2`)
2. Uruchom Apache + MySQL
3. Otwórz `http://localhost/Sklep-warzywny/sklep.php`

---

[⬅️ Powrót do kategorii Egzaminy](../README.md) · [⬅️ Powrót do głównego README](../../README.md)