# 🃏 Gra w oczko (Blackjack)

> Karciana gra w oczko (Blackjack) z talią 52 kart, gracz kontra AI (bot). System punktacji z paskiem postępu wizualizującym przewagę gracza lub oponenta. Wygrane są zliczane, a koniec gry następuje po osiągnięciu skrajnej wartości paska.

---

## 🎯 Funkcjonalność

- **Talia 52 kart** — kompletna talia z obrazami kart
- **Gracz vs Bot** — rozgrywka turowa z logiką AI
- **System punktacji**:
  - Remis — „Potyczka nie została rozstrzygnięta"
  - Wygrana gracza — pasek przesuwa się w lewo
  - Wygrana bota — pasek przesuwa się w prawo
- **Pasek postępu** — wizualizacja przewagi (start od środka)
- **Koniec gry** — gdy pasek osiągnie skrajną wartość
- **Zliczanie wygranych** — każde rozdanie jest sumowane
- **Prezentacja wideo** — dołączony film MP4 z rozgrywką

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Strona gry |
| `dynamika.js` | Pełna logika gry (27KB) |
| `piekno.css` | Stylizacja interfejsu |
| `52/` | Folder z 52 obrazami kart |
| `oczko.png` | Grafika tytułowa |
| `Zasady-gry.txt` | Opis zasad gry |
| `prezentacja.mp4` | Film demonstracyjny (8.5 MB) |

## 🛠️ Technologie

- HTML5 — layout gry, elementy interaktywne
- CSS3 — stylizacja kart, pasek postępu, animacje
- JavaScript (ES6) — logika gry, AI bota, zarządzanie talią, system punktacji

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Gry](../README.md) · [⬅️ Powrót do głównego README](../../README.md)