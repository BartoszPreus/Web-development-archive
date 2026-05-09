# 🚌 Wycieczka szkolna — Kalkulator kosztów

> Formularz kalkulujący koszt wycieczki szkolnej na podstawie parametrów: liczba uczniów, długość wycieczki, koszty noclegu, wyżywienia, autokaru, dofinansowanie i zamożność uczniów. Aplikacja oblicza całkowity koszt i koszt na ucznia.

---

## 🎯 Funkcjonalność

- **Parametry wejściowe**:
  - Liczba uczniów (5–3000 osób)
  - Długość wycieczki (1–365 dni)
  - Koszt noclegu za noc (10–1000 zł)
  - Koszt wyżywienia za osobę/dzień (10–100 zł)
  - Całościowy koszt autokaru (800–438 000 zł)
  - Dofinansowanie z komitetu rodzicielskiego (0–10 000 zł)
  - Zamożność uczniów (0–10 000 zł)
- **Walidacja** — wszystkie pola wymagane, z ograniczeniami min/max
- **Obliczenia** — kalkulacja po stronie JavaScript

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Formularz z parametrami wycieczki |
| `wycieczka.js` | Logika obliczeń kosztów |
| `css.css` | Arkusz stylów |

## 🛠️ Technologie

- HTML5 — `<form>`, `<input type="number">` z `min`, `max`, `step`, `required`
- CSS3 — stylizacja formularza
- JavaScript — obsługa `submit`, obliczenia matematyczne, dynamiczny DOM

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Formularze](../README.md) · [⬅️ Powrót do głównego README](../../README.md)