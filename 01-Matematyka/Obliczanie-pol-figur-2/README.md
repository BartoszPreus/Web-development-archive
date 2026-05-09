# 📐 Obliczanie pól figur — Koła wpisane i opisane

> Kalkulator obliczający pola kół wpisanych w kwadrat i opisanych na kwadracie na podstawie długości przekątnej `d`. Aplikacja wyznacza stopień pokrycia koła dużego przez koło małe.

---

## 🎯 Funkcjonalność

- Użytkownik podaje długość przekątnej `d` kwadratu
- Aplikacja oblicza:
  - **Bok kwadratu** `a`: `a = d × √2 / 2`
  - **Promień koła wpisanego** `r`: `r = a / 2`
  - **Promień koła opisanego** `R`: `R = d / 2`
  - **Pole koła wpisanego**: `π × r²`
  - **Pole koła opisanego**: `π × R²`
  - **Stopień pokrycia** — procentowy udział małego koła w dużym
- Wyniki zaokrąglane do 4 miejsc po przecinku

## 🛡️ Walidacja danych

- Wartość `d` musi być liczbą dodatnią
- Obsługa zamiennika `,` na `.`
- Blokada "Anuluj" (pętla `do...while`)

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Strona główna |
| `JavaScriptum.js` | Logika obliczeń |
| `stylki_styleczki.css` | Arkusz stylów |
| `zdjecie.png` | Rysunek pomocniczy |
| `sprawdzanko.png` | Screenshot działania |
| `schemat 23.ddd` | Schemat algorytmu |

## 🛠️ Technologie

- HTML5, CSS3, JavaScript (ES6)

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Matematyka](../README.md) · [⬅️ Powrót do głównego README](../../README.md)