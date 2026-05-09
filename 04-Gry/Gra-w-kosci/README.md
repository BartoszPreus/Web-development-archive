# 🎲 Gra w kości

> Interaktywny symulator rzutu kostką z animacjami GIF, tabelą statystyk częstotliwości wypadania każdej wartości (1–6) oraz historią wszystkich losowań.

---

## 🎯 Funkcjonalność

- **Rzut kostką** — kliknięcie na animowany GIF losuje wynik (1–6)
- **Animacje**:
  - GIF statyczny → animowany przy najechaniu myszką
  - Zamiana na obraz wyniku po kliknięciu
- **Statystyki w czasie rzeczywistym**:
  - Aktualny wynik rzutu
  - Częstotliwość wypadania każdej wartości (1–6) w tabeli
  - Historia losowań (nr losowania + wynik)
- **Panel historii** — rozwijany przyciskiem „Pokaż historię"
- **Prezentacja wideo** — dołączony film MP4 z demonstracją

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Strona gry |
| `script.js` | Logika gry, losowanie, statystyki |
| `piekno.css` | Stylizacja interfejsu |
| `kostka1.jpg` – `kostka6.jpg` | Obrazy ścian kostki |
| `kostka_ani.gif` | Animacja toczenia kostki |
| `kostka_def.gif` | Kostka statyczna (domyślna) |
| `rzucamy kością.mp4` | Film demonstracyjny |

## 🛠️ Technologie

- HTML5 — tabele, obrazy, zdarzenia `onclick`, `onmouseover`, `onmouseout`
- CSS3 — tekst wertykalny, layout panelowy, linie poziome
- JavaScript — `Math.random`, dynamiczne wstawianie wierszy tabeli, zarządzanie stanem

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Gry](../README.md) · [⬅️ Powrót do głównego README](../../README.md)