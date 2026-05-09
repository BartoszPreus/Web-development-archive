# 📊 Wykres słupkowy

> Generator interaktywnych wykresów słupkowych rysowanych na elemencie Canvas. Aplikacja losuje zbiór danych (32–42 wartości), sortuje je malejąco i rysuje kolorowy wykres z osią OX, średnią arytmetyczną i oznaczeniem wartości ekstremalnych.

---

## 🎯 Funkcjonalność

- **Losowanie danych** — automatyczne generowanie 32–42 losowych wartości z zakresu od -150 do 350
- **Sortowanie** — dane sortowane malejąco przed wyświetleniem
- **Rysowanie wykresu**:
  - Oś OX rysowana dynamicznie (góra/środek/dół) w zależności od danych
  - Słupki w górę (wartości dodatnie) i w dół (ujemne)
  - Automatyczne skalowanie odstępów między słupkami
- **Kolorowanie**:
  - 🟢 Zielony — wartość maksymalna
  - 🟣 Fioletowy — wartość minimalna
  - 🔴 Czerwony — pozostałe wartości
  - 🔵 Cyjanowy — linia średniej arytmetycznej
- **Statystyki** — suma, średnia, min, max wyświetlane w konsoli

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Strona z elementem Canvas (2000×1000) |
| `js.js` | Główna logika rysowania wykresu |
| `pomoc_libisen.js` | Biblioteka pomocnicza |
| `css.css` | Stylizacja przycisku i tła |

## 🛠️ Technologie

- HTML5 Canvas API — `getContext('2d')`, `moveTo`, `lineTo`, `stroke`
- JavaScript (ES6) — sortowanie, generowanie losowe, dynamiczne skalowanie

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce → kliknij „WPROWADŹ DANE DO WYKONANIA WYKRESU"
```

---

[⬅️ Powrót do kategorii Matematyka](../README.md) · [⬅️ Powrót do głównego README](../../README.md)