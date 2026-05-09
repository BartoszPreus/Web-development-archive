# 🧮 Wzór matematyczny

> Interaktywny kalkulator rozwiązujący złożony wzór matematyczny z sumowaniem sigma (Σ). Użytkownik podaje parametry (β, c, α, b), a aplikacja generuje losowe tablice danych i oblicza wartość końcową γ.

---

## 🎯 Funkcjonalność

- **Wprowadzanie parametrów** z walidacją:
  - `β` (beta) — dowolna liczba
  - `c` — dowolna liczba
  - `α` (alfa) — kąt w stopniach z zakresu ⟨30°, 75°⟩
  - `b` — liczba ≤ c
- **Generowanie tablic losowych** — 13-elementowe tablice `a[]` i `x[]`
- **Obliczanie sumy sigma**:
  ```
  σ = Σ|((π / cos(α) + a[i]) × b) / x[i]^(b - a[i])|
  ```
- **Wynik końcowy**: `γ = σ^(1/8) + β`

## 🛡️ Walidacja danych

- Sprawdzanie typu (liczba vs tekst)
- Walidacja zakresu α (30–75°)
- Warunek b ≤ c
- Blokada anulowania dialogu

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Strona główna |
| `jojo.js` | Logika obliczeń i walidacji |
| `pieknosci.css` | Arkusz stylów |
| `zadanko.JPG` | Zdjęcie treści zadania |
| `generator_losowych_hasel.py` | Dodatkowy skrypt Python — generator haseł |

## 🛠️ Technologie

- HTML5, CSS3, JavaScript (ES6) — `Math.PI`, `Math.cos`, `Math.abs`, `Math.random`
- Python — generator losowych haseł

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Matematyka](../README.md) · [⬅️ Powrót do głównego README](../../README.md)