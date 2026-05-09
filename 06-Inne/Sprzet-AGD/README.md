# 🤖 Sprzęt AGD — Konfigurator robota kuchennego

> Zaawansowany konfigurator robota kuchennego z pełną hierarchią klas OOP (JavaScript ES6+). Formularz pozwala wybrać parametry urządzenia (firma, model, moc, klasa energetyczna, wymiary, itd.), a system tworzy obiekt z prywatną enkapsulacją.

---

## 🎯 Funkcjonalność

- **Konfigurator formularzy** — dynamiczna zmiana opcji w zależności od wybranej firmy:
  - Tefal, Bosch, Kenwood, Niestandardowy
  - Numery seryjne, napięcie, MTBF (automatycznie dostosowane)
- **Parametry urządzenia**: rodzaj robota, liczba obrotów, tryby pracy, WiFi, szatkownica, wyświetlacz, mieszadła, ostrza, zasilacz, moc, klasa energetyczna, wymiary, waga, kolor
- **Hierarchia klas OOP**:
  ```
  ElDev (urządzenie elektryczne)
    └── AGDDev (urządzenie AGD)
        └── FoodProcessor (robot kuchenny)
  ```
- **Metody**: `on()`, `off()`, `report()`, `zmien_tryb_pracy()`, `zmien_mieszadlo()`, `zmien_ostrze()`
- **Pola prywatne** — enkapsulacja z `#` (ES2022)

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Formularz + klasy JS (inline) |
| `dzialnko.js` | Logika formularza i dynamiczna zmiana opcji |
| `piekno.css` | Arkusz stylów |
| `robotas1.png`, `robotas2.png` | Grafiki robotów |
| `zdjecia/` | Folder ze zdjęciami |

## 🛠️ Technologie

- HTML5 — rozbudowany formularz (select, number, checkbox, radio)
- CSS3 — stylizacja fieldset, layout
- JavaScript (ES6+) — `class`, `extends`, `super`, pola `#private`, `constructor`

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Inne](../README.md) · [⬅️ Powrót do głównego README](../../README.md)