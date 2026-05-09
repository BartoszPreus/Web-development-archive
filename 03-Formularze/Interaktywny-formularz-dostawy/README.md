# 📦 Interaktywny formularz dostawy

> Formularz zamówienia obuwia z dynamiczną kalkulacją ceny brutto (VAT), przełączaniem motywu kolorystycznego i podsumowaniem zamówienia. Stawka VAT wybierana przez radio buttony lub suwak (przełączalny interfejs).

---

## 🎯 Funkcjonalność

- **Dane klienta** — imię, nazwisko, e-mail z walidacją
- **Wybór towaru** — lista rozwijana z cenami netto (Kalosze, Bambosze, Sandały, Trampeczki, Kumasze)
- **Stawka VAT** — przełączalna między:
  - 📻 Radio buttons (0%, 3%, 7%, 23%)
  - 🎚️ Suwak `<input type="range">`
- **Opcja faktury** — checkbox „Proszę o fakturę"
- **Data dostawy** — pole daty z minimum = jutro
- **Motyw kolorystyczny** — przełączanie czarno-biały / zielony
- **Podsumowanie** — po zatwierdzeniu: dane klienta, kwota netto, stawka VAT, kwota do zapłaty

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Formularz z pełną logiką JS |
| `cs.css` | Arkusz stylów |

## 🛠️ Technologie

- HTML5 — formularze, `fieldset`, `legend`, `date`, `email`
- CSS3 — dynamiczna zmiana motywu kolorystycznego
- JavaScript — przełączanie UI (radio ↔ range), kalkulacja VAT, walidacja, generowanie podsumowania

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Formularze](../README.md) · [⬅️ Powrót do głównego README](../../README.md)