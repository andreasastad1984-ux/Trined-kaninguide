# Trines kaninguide

Dette repoet er satt opp for Expo + EAS og kan bygges til APK via GitHub Actions.

## Innhold
- `App.js`
- `package.json`
- `app.json`
- `eas.json`
- `.github/workflows/build-apk.yml`
- `assets/`

## Før du bygger
Du må gjøre to ting selv:

### 1) Legg inn Expo-token i GitHub
I GitHub-repoet:
- Settings
- Secrets and variables
- Actions
- New repository secret

Lag en secret som heter:
`EXPO_TOKEN`

### 2) Bytt ut projectId
Åpne `app.json` og erstatt:
`REPLACE_WITH_YOUR_EXPO_PROJECT_ID`

med din ekte Expo/EAS projectId.

Hvis du ikke har en projectId ennå, kan du få den ved å logge inn i Expo og opprette prosjektet med EAS.

## Bygge APK i GitHub
Når filene er lastet opp:
- gå til `Actions`
- velg `Build Android APK`
- trykk `Run workflow`

## Viktig
Uten gyldig `EXPO_TOKEN` og ekte `projectId` vil ikke GitHub-builden fullføre. Resten av prosjektet er klart.
