# Planinar

Planinar is a personal log of mountain hikes in Bosnia and Herzegovina. Hikers save each trip with photos and the start location, and look back at their season.

Semester project for **IT 3003 Cross-Platform Development**, International Burch University.

## Screenshots

Screenshots will be added as the app grows.

## Tech stack

- [React Native](https://reactnative.dev) with [Expo](https://expo.dev) SDK 58
- TypeScript
- Expo Router for navigation

## Run the project

You need [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone.

```bash
git clone https://github.com/enisit/planinar.git
cd planinar
npm install
npx expo start
```

Scan the QR code in the terminal with the Camera app (iPhone) or from inside Expo Go (Android). If the phone cannot connect, start the server with `npx expo start --tunnel`.

## Project structure

```
src/
  app/            Screens (Expo Router)
  components/     Reusable components, such as HikeCard, FormField and HikeForm
  constants/      Theme: colours and spacing
  data/           Mock data, used until the backend is added
  store/          Zustand store for the hikes
  utils/          Helpers, such as form validation and formatting
  types.ts        Shared TypeScript types
```

## State

| State | Who needs it | Where it lives |
| --- | --- | --- |
| The selected filter chip | Only the list | Local `useState` in the list |
| The selected sort | Only the list | Local `useState` in the list |
| `refreshing` (pull to refresh) | Only the list | Local `useState` in the list |
| Form values | Only the form | Local `useState` in `HikeForm` |
| `showErrors` | Only the form | Local `useState` in `HikeForm` |
| `saving` | Only the form | Local `useState` in `HikeForm` |
| `saveError` | Only the form | Local `useState` in `HikeForm` |
| The hikes | List, details, Stats, both forms | Global store |
| Loading status of the hikes | Every screen that shows hikes | Global store |
| Light or dark mode | Every screen | The device, read with `useColorScheme` |

A selector that returns `{ hikes, status }` fails because it builds a new object on every call, Zustand always sees a change, and the screen re-renders until it hits "Maximum update depth exceeded".

## Hike form

The form for adding and editing a hike. The id and the photo are filled in by the app, and the date starts as today.

| Field      | Input                     | Keyboard                               | Rule                                              |
| ---------- | ------------------------- | -------------------------------------- | ------------------------------------------------- |
| Name       | Text                      | `default`, capitalised words           | Required, not only spaces, at most 60 characters  |
| Mountain   | Text                      | `default`, capitalised words           | Required, not only spaces, at most 40 characters  |
| Date       | Date as text `YYYY-MM-DD` | `numbers-and-punctuation` (iOS)        | A real date, not in the future                    |
| Distance   | Number (km)               | `decimal-pad`                          | A number above 0 and at most 100; `11,5` = `11.5` |
| Difficulty | Choice: easy, medium, hard | –                                     | Required, no default                              |
| Notes      | Switch + multiline text   | `default`, sentences                   | Optional; at most 500 characters                  |

## Features

- [x] List of hikes (mock data)
- [x] Hike card with photo, mountain, distance and difficulty
- [x] Light and dark theme, responsive grid (1–3 columns)
- [x] List screen with FlatList: loading, error and empty states, pull-to-refresh
- [x] Filter by difficulty, sort by newest or longest
- [x] Long press to delete a hike (with confirmation)
- [x] Hike details screen (dynamic route), About screen and not-found screen
- [x] Tabs for Hikes and Stats, and a modal for adding a hike
- [x] Add and edit a hike with one form: right keyboards, Next between fields, difficulty chips, notes switch, validation and keyboard handling
- [x] Global store: the hikes and their loading status live in one Zustand store that every screen reads and changes through actions
- [ ] Photo from the camera or gallery
- [ ] Data saved on the device
- [ ] Login and hikes stored in Supabase
- [ ] Installable Android build

Extras if time allows: a map of all start locations, total kilometres this year, filtering by mountain.

## Author

Enis Gegic
