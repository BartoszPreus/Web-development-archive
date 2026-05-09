# 🚢 Gra w statki — Generator planszy

> Generator losowej planszy do gry w statki (10×10) napisany w PHP. Algorytm automatycznie rozmieszcza statki (1×4, 2×3, 3×2, 4×1) z zachowaniem reguł — statki nie mogą się stykać nawet po przekątnej.

---

## 🎯 Funkcjonalność

- **Plansza 10×10** — generowana po stronie serwera (PHP)
- **Flota statków**:
  - 1 × czteromasztowiec (4 pola)
  - 2 × trójmasztowce (3 pola)
  - 3 × dwumasztowce (2 pola)
  - 4 × jednomasztowce (1 pole)
- **Algorytm rozmieszczania**:
  - Losowa pozycja i orientacja (pionowa/pozioma)
  - Walidacja kolizji — sprawdzanie sąsiedztwa (8 kierunków)
  - Zabezpieczenie przed wyjściem poza planszę
- **Kolorowanie pól**: biały (puste), szary (statek), jasny szary (przerwa)
- **Zapis do pliku** — współrzędne statków zapisywane do `pliczek.txt`
- **Wyświetlanie współrzędnych** — lista pozycji każdego statku

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.php` | Generator planszy (PHP + CSS inline) |
| `pliczek.txt` | Plik z zapisanymi zestawieniami |

## 🛠️ Technologie

- PHP — `array_fill`, `rand`, pętle `for`/`foreach`, `fopen`/`fwrite`
- HTML5 — tabela `<table>` generowana dynamicznie
- CSS — klasy `.empty`, `.ship`, `.gap` dla pól planszy

## ▶️ Uruchomienie

Wymaga serwera PHP (np. XAMPP):
```
http://localhost/Gra-w-statki/index.php
```

Każde odświeżenie strony generuje nową planszę.

---

[⬅️ Powrót do kategorii Gry](../README.md) · [⬅️ Powrót do głównego README](../../README.md)