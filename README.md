# Task Manager

A robust, type-safe mobile application built with **React Native**, **Expo**, and **TypeScript**. This application allows users to manage tasks with advanced features like priority levels, status tracking, and local data persistence.

## Features

- **Add & Edit Tasks**: Create new tasks or modify existing ones using a sleek, focused Modal interface.
- **Assignee Tracking**: Assign specific tasks to team members.
- **Priority Levels**: Categorize tasks as `Low`, `Medium`, or `High` with visual color-coding.
- **Custom Status Flow**: Track progress through `Todo`, `In Progress`, and `In Review`.
- **Delete Confirmation**: A safety dialog to prevent accidental deletion of tasks.
- **Local Persistence**: Tasks are saved to the device's storage and persist even after the app is closed or refreshed.
- **Modern UI/UX**: Built with modern design principles, including a Floating Action Button (FAB), optimized list rendering, and safe-area handling.

---

## Setup and Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Expo Go](https://expo.dev/client) app installed on your physical device (iOS/Android) OR an emulator.

### Steps to Run
1. **Clone the repository**:
-  git clone https://github.com/ahmed-hamdi-z/task-manager.git

2. **Extract/Clone the project**:
   ```bash
   cd task-manager

3. **Install dependencies**:
- npm install

4. **Start the development server**:
- npx expo start 

## Libraries
- `TypeScript`: Type safety.
- `@react-native-async-storage/async-storage`: Persistence.
- `react-native-safe-area-context`: Layout handling.

