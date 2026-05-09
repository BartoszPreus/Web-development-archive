# 🎚️ Suwak — Dynamiczny input

> Minimalistyczna aplikacja demonstrująca dynamiczne przełączanie typu pola wejściowego między trybami: Liczba, Tekst i Suwak. Wartość jest zachowywana przy przełączaniu, a po zatwierdzeniu wyświetlany jest wynik.

---

## 🎯 Funkcjonalność

- **3 tryby inputu** (przełączane kliknięciem):
  - `[Liczba]` — `<input type="number">`
  - `[Tekst]` — `<input type="text">`
  - `[Suwak]` — `<input type="range">` z dynamicznym zakresem
- **Zachowanie wartości** — przełączanie trybu nie resetuje wprowadzonej wartości
- **Dynamiczny zakres suwaka** — min/max obliczane na podstawie aktualnej wartości: `[val×0.8-50, val×1.2+50]`
- **Wynik** — `<fieldset>` z legendą wyświetlającą wprowadzoną wartość

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Cała aplikacja w jednym pliku (HTML + JS inline) |

## 🛠️ Technologie

- HTML5 — `<span>`, `<form>`, `<output>`, `<fieldset>`, `<legend>`
- CSS3 — efekt hover na przyciskach trybu
- JavaScript — dynamiczne `innerHTML`, zmiana typów inputów, obsługa `document.write`

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Formularze](../README.md) · [⬅️ Powrót do głównego README](../../README.md)