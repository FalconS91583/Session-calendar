# Instrukcja utrzymania źródła danych (Google Sheets)

Ten dokument opisuje, jak poprawnie uzupełniać arkusz Google Sheets, aby dane były poprawnie wyświetlane w kalendarzu sesji.

## Link do arkusza
Aktualne źródło znajduje się pod adresem: [Google Sheets](https://docs.google.com/spreadsheets/d/1FvfGu9IRIYyKFdMu41Fx1dY1NO6b_rVqFC0sCANnt2E/edit)

## Struktura arkusza
1.  **Kolumna A (Data):** Musi zawierać datę w formacie `Dzień Miesiąc` (np. `12 czerwca` lub `12 June`).
2.  **Kolumny B-P (Godziny):** Nagłówki w trzecim wierszu powinny zawierać godziny (np. `08:00`, `09:00`, ...).
3.  **Wiersze:** Każdy wiersz odpowiada jednemu dniu.

## Dodawanie przedmiotów
*   Wpisz nazwę przedmiotu w komórkę odpowiadającą dacie i godzinie startu.
*   **Czas trwania:** Jeśli przedmiot trwa dłużej niż jedną godzinę, wpisz tę samą nazwę w **sąsiednie komórki poziomo**. System automatycznie złączy je w jeden blok (np. `08:00` i `09:00` z tą samą nazwą oznacza trwanie od 08:00 do 10:00).
*   **Kilka przedmiotów:** Jeśli w tej samej godzinie odbywa się kilka egzaminów/zajęć, oddziel je **przecinkiem** (np. `IOT, Sieci`).
*   **Numery terminów:** Możesz opcjonalnie dodać numer terminu w nawiasie, np. `Eksploracja danych (1)`. System przypisze to do konkretnego "Terminu 1" w aplikacji. Jeśli nie podasz numeru, system przypisze terminy chronologicznie.

## Obsługiwane nazwy przedmiotów
Aplikacja rozpoznaje poniższe nazwy (można używać skrótów):

| Pełna nazwa | Obsługiwane skróty / Warianty |
| :--- | :--- |
| **Eksploracja danych** | `Eks. danych`, `Eksploracja danych` |
| **Art. naukowe** | `Art Naukowe`, `Art. naukowe` |
| **Sztuczna Inteligencja** | `Sys. Sztucznej inteligencji`, `Sztuczna Inteligencja`, `SI` |
| **Bariery w przestrzeni cyfrowej** | `Bariery`, `Bariery w przestrzeni cyfrowej` |
| **Etyka i ekonomia** | `Ekonomia`, `Etyka i ekonomia` |
| **Internet rzeczy** | `IOT`, `Internet rzeczy` |
| **Sieci** | `Sieci` |
| **Eksperyment** | `Eksperyment` |
| **Wprowadzenie na rynek pracy** | `Rynek pracy`, `Wprowadzenie na rynek pracy` |
| **Metody wnioskowania wielokryterialnego** | `Metody wnioskowania wiel.`, `Metody wnioskowania wielokryterialnego` |
| **Wykład monograficzny** | `Wykład monograficzny` |

## Uwagi techniczne
*   Arkusz jest odświeżany co 30 sekund w aplikacji.
*   Puste komórki oznaczają brak zajęć.
*   Słowo `Weekend` w kolumnie Data lub w komórkach godzin powoduje pominięcie danego dnia/godziny.
