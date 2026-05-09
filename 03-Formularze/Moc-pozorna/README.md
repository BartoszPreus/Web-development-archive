# ⚡ Moc pozorna

> Kalkulator mocy pozornej [VA] urządzeń sieciowych. Formularz tabelaryczny pozwala wprowadzić 5 urządzeń (typ, nazwa, ilość, moc czynna), a aplikacja oblicza moc pozorną z uwzględnieniem współczynnika mocy dla danego typu urządzenia.

---

## 🎯 Funkcjonalność

- **Tabela urządzeń** — 5 wierszy do wprowadzenia:
  - Typ urządzenia (select): Monitor, Drukarka, Serwer, Ruter, Stacja Kliencka
  - Nazwa urządzenia (tekst)
  - Ilość (liczba)
  - Moc czynna [W]
- **Współczynniki mocy** — różne dla każdego typu: 1.1 – 1.4
- **Obliczanie mocy pozornej** — `VA = W × 1.4 × współczynnik_typu`
- **Tabela wyników** — dynamicznie generowana tabela z mocą pozorną [VA]
- **Tooltip** — treść zadania widoczna po najechaniu na link

## 📁 Pliki projektu

| Plik | Opis |
|---|---|
| `index.html` | Formularz z tabelą i logiką obliczeń |
| `css.css` | Arkusz stylów |

## 🛠️ Technologie

- HTML5 — tabele, formularze, `select`, `number`
- CSS3 — stylizacja tabel, tooltip CSS
- JavaScript — dynamiczne tworzenie wierszy tabeli (`insertRow`, `insertCell`), obliczenia

## ▶️ Uruchomienie

```
Otwórz index.html w przeglądarce
```

---

[⬅️ Powrót do kategorii Formularze](../README.md) · [⬅️ Powrót do głównego README](../../README.md)