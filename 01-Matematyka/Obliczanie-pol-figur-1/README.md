# 📐 Obliczanie pól figur — Kwadraty w okręgu

> Interaktywny kalkulator pól dwóch kwadratów (małego i dużego) wpisanych w okrąg o zadanym promieniu `r`. Aplikacja oblicza pole zacieniowanej figury powstałej między kwadratami.

---

## 🎯 Funkcjonalność

- Użytkownik podaje wartość promienia `r` okręgu
- Aplikacja oblicza:
  - **Bok kwadratu** `a` na podstawie promienia: `a = r × √2 / 2`
  - **Pole małego kwadratu** (o boku 2a): `Pm = 4a²`
  - **Pole dużego kwadratu** (o boku 4a): `Ps = 16a²`
  - **Pole zacieniowanej figury**: `Pz = Ps - Pm`
- Wyniki zaokrąglane do 2 miejsc po przecinku
- Schemat blokowy algorytmu dołączony jako grafika

## 🛡️ Walidacja danych

- Wartość `r` musi być liczbą większą od zera
- Obsługa separatora dziesiętnego (`,` → `.`)
- Blokada przycisku "Anuluj" w oknie dialogowym
- Szczegółowe komunikaty błędów przy nieprawidłowych danych

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `stronka.html` | Strona główna aplikacji |
| `skrypty.js` | Logika obliczeń i walidacji |
| `piekno.css` | Arkusz stylów |
| `kwadraciki.png` | Rysunek pomocniczy — schemat figur |
| `kwadraty.png / .svg` | Grafika wektorowa kwadratów |
| `schemat blokowy/` | Schemat blokowy algorytmu |

## 🛠️ Technologie

- HTML5, CSS3, JavaScript (ES6)

## ▶️ Uruchomienie

```
Otwórz stronka.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Matematyka](../README.md) · [⬅️ Powrót do głównego README](../../README.md)