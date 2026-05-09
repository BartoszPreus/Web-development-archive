# 💨 Suszarka do włosów — Symulator OOP

> Rozbudowany symulator suszarki do włosów z pełną hierarchią klas OOP (JavaScript ES6+). Formularz konfiguracyjny pozwala wybrać markę (Remington/Philips/własna) i model, a system automatycznie ustawia parametry techniczne urządzenia.

---

## 🎯 Funkcjonalność

- **Wybór marki i modelu** — dynamiczna zmiana parametrów:
  - REMINGTON: AC5860, D4740
  - PHILIPS: modele Philips
  - Własne parametry
- **Parametry suszarki**: rodzaj, siła nawiewu, prędkość, regulacja temperatury, generator jonów ujemnych, powłoka, filtr, nakładki, dyfuzor, tłumik hałasu, składana rączka
- **Parametry techniczne**: zasilacz AC/DC, napięcie, moc, MTBF, klasa energetyczna, wymiary, waga
- **Hierarchia klas OOP**:
  ```
  ElDev (urządzenie elektryczne)
    └── AGDDev (urządzenie AGD)
        └── hair_dryer (suszarka)
  ```
- **Metody suszarki**:
  - `filtr_on()` / `filtr_off()` — montaż/demontaż filtru
  - `nakladki_on()` / `nakladki_off()` — nakładki koncentrujące
  - `tlumik_on()` / `tlumik_off()` — tłumik hałasu
  - `raczka_zloz()` / `raczka_rozloz()` — składana rączka
- **Walidacja stanów** — np. nie można wymieniać filtru przy włączonej suszarce

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `DEV_el.html` | Formularz + klasy JS (inline) |
| `mechanizmy.js` | Logika formularza i zmiana marki/modelu |

## 🛠️ Technologie

- HTML5 — rozbudowany formularz konfiguracyjny
- JavaScript (ES6+) — `class`, `extends`, `super`, pola `#private`, walidacja stanów

## ▶️ Uruchomienie

```
Otwórz DEV_el.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Inne](../README.md) · [⬅️ Powrót do głównego README](../../README.md)