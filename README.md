# Digital Hymnal App - Atsam A Loho U Dedoo

A mobile application for accessing hymns and listening to live worship radio for the Deeper Life Bible Church TIV Language.

## Features

- Browse and search through a collection of hymns
- View hymn details with lyrics
- Listen to live worship radio
- Play/pause radio stream with buffering indicator
- Offline support for hymns and radio stream

## Technical Stack

- React Native with Expo
- TypeScript
- React Context for state management
- Expo AV for audio playback
- Lucide React Native for icons
- Workbox for service worker and offline support

## Project Structure

- `app/`: Contains the main application screens and navigation
- `hooks/`: Custom React hooks
- `Store/`: Data storage and state management
- `assets/`: Application assets (icons, splash screen)
- `public/`: Web assets and service worker

## Setup and Running the App

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the app:
   ```bash
   npm start
   ```

3. For Android:
   ```bash
   npm run android
   ```

4. For iOS:
   ```bash
   npm run ios
   ```

5. For web (with service worker):
   ```bash
   npm run web
   ```

6. Build the web version with service worker:
   ```bash
   npm run build
   ```

## Enhancement Plan

See [enhancement_plan.md](enhancement_plan.md) for detailed information on planned improvements and optimizations.

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/YourFeature`)
3. Make your changes
4. Commit your changes (`git commit -am 'Add some feature'`)
5. Push to the branch (`git push origin feature/YourFeature`)
6. Create a new Pull Request

## License

This project is licensed under the MIT License.
