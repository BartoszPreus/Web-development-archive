# 🌍 Kreator landu

> Rozbudowany konfigurator parametrów wirtualnego świata (landu) z formularzem PHP. Użytkownik ustala nazwę, rozmiar, formę terenu, rodzaj powierzchni, klimat, temperaturę i roślinność — dane przesyłane do backendu PHP.

---

## 🎯 Funkcjonalność

- **Nazwa landu** — pole tekstowe z walidacją (wielka litera + regex)
- **Rozmiar** — radio buttons: small / moderate / large
- **Forma terenu** — select: archipelag / normal / kontynenty
- **Liczba wysp** — dynamicznie zmieniana w zależności od formy terenu
- **Powierzchnia** — checkboxy: góry, wzgórza, rzeki, jeziora, pustynie, stepy, sawanny, bagna
- **Roślinność** — textarea z opisem
- **Temperatura** — `<input type="color">` → automatyczna klasyfikacja: cool / temperate / warm
- **Klimat** — suwak `<input type="range">`: arid / normal / wet
- **Przyciski**: Zatwierdź, Losuj wszystkie ustawienia, Wyczyść

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.php` | Formularz konfiguratora |
| `wynik.php` | Strona wyników (backend) |
| `cos.css` | Arkusz stylów |
| `tlo.jpg` | Tło formularza |
| `zdj.png` | Grafika dekoracyjna |

## 🛠️ Technologie

- HTML5 — `text`, `radio`, `select`, `checkbox`, `textarea`, `color`, `range`
- CSS3 — tło z przezroczystością, layout formularza
- JavaScript — dynamiczny DOM, zdarzenia `change`/`input`
- PHP — przetwarzanie danych formularza (metoda GET)

## ▶️ Uruchomienie

Wymaga serwera PHP (np. XAMPP):
```
http://localhost/Kreator-landu/index.php
```

---

[⬅️ Powrót do kategorii Formularze](../README.md) · [⬅️ Powrót do głównego README](../../README.md)