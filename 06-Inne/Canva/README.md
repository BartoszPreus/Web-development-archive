# 🎨 Canva — Animacje Canvas

> Dwie animacje graficzne w czasie rzeczywistym na elemencie HTML5 Canvas: kolorowe „frędzle" (losowe linie) i koncentryczne kwadraty z obracającymi się łukami.

---

## 🎯 Funkcjonalność

### Animacja 1: Frędzle (Fringe)
- Losowe kolorowe linie rysowane od góry canvy w dół
- Każda linia ma losowy kolor RGB i losową długość
- Odświeżanie co 150ms (`setInterval`)

### Animacja 2: Koncentryczne kwadraty + obracające się łuki
- Kwadraty rysowane od zewnątrz do środka z gradientem szarości
- 16 łuków (arcs) obracających się wokół centrum
- Efekt hipnotyczny — ciągła rotacja co 20ms

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Strona z elementami Canvas |
| `kanwa.js` | Logika rysowania animacji |
| `css.css` | Minimalna stylizacja |
| `libsien_v0.js` | Biblioteka pomocnicza (`uniRand`, `angleToRad`) |

## 🛠️ Technologie

- HTML5 Canvas — `getContext('2d')`, `strokeRect`, `moveTo`, `lineTo`, `arc`
- JavaScript — `setInterval`, losowość RGB, konwersja kątów, gradient

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

Animacje uruchamiają się automatycznie.

---

[⬅️ Powrót do kategorii Inne](../README.md) · [⬅️ Powrót do głównego README](../../README.md)