# 🧾 Raport towaru

> Formularz zamówienia towaru z automatycznym obliczaniem ceny brutto. Użytkownik podaje nazwę towaru, ilość i cenę netto, a aplikacja generuje raport z kalkulacją.

---

## 🎯 Funkcjonalność

- **Formularz zamówienia**:
  - Nazwa towaru (tekst, wymagane)
  - Ilość towaru w sztukach (liczba, min: 1)
  - Cena netto za sztukę (liczba, min: 0.01, krok: 0.01)
- **Obliczenia** — automatyczna kalkulacja po zatwierdzeniu
- **Przyciski** — „Sprawdź" (submit) i „Wyczyść" (reset)
- **Layout** — nagłówek, menu boczne, obszar formularza

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `zadanko.html` | Formularz zamówienia |
| `skryptowanko.js` | Logika obliczeń |
| `style.css` | Arkusz stylów |

## 🛠️ Technologie

- HTML5 — `<form>`, `<legend>`, `<input>` z atrybutami walidacji
- CSS3 — layout z panelem bocznym
- JavaScript — przechwytywanie submit, obliczenia, wyświetlanie wyników

## ▶️ Uruchomienie

```
Otwórz zadanko.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Formularze](../README.md) · [⬅️ Powrót do głównego README](../../README.md)