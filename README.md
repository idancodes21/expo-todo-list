# TODO — Task Manager App

A clean, clutter-free mobile todo app built with **React Native** and **Expo**. Create an account, log in, and keep all your tasks organized in one simple place.

## Features

- Onboarding screen introducing the app
- User registration (full name, email, password)
- Login with email and password
- Personalized greeting on the home screen
- Add new tasks
- Mark tasks as completed
- Delete tasks
- Live task counter and progress ("1 of 1 tasks completed")
- Friendly empty state when there are no tasks

## Screenshots

|                                    Onboarding                                     |                                   Register                                    |                                  Login                                  |
| :-------------------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :---------------------------------------------------------------------: |
| <img src="./screenshots/01-onboarding.jpg" width="220" alt="Onboarding screen" /> | <img src="./screenshots/02-register.jpg" width="220" alt="Register screen" /> | <img src="./screenshots/03-login.jpg" width="220" alt="Login screen" /> |

|                                          Empty State                                           |                                              Completed Task                                               |
| :--------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------: |
| <img src="./screenshots/04-empty-tasks.jpg" width="220" alt="My Tasks screen with no tasks" /> | <img src="./screenshots/05-completed-task.jpg" width="220" alt="My Tasks screen with a completed task" /> |

### Walkthrough

1. **Onboarding** – "Get things done with TODO" introduces the app, with a Register button to get started.
2. **Register** – New users sign up with their full name, email address and password. Existing users can jump to Sign In.
3. **Login** – "Welcome Back!" screen with email, password and a Forgot Password link.
4. **My Tasks (empty)** – A greeting, a task counter and an input to add your first task.
5. **My Tasks (with a task)** – Tasks show their status, can be marked complete, and can be deleted with the trash button.

## Tech Stack

- [Expo](https://expo.dev/) / React Native
- TypeScript
- Expo Router (file-based navigation)

<!-- Add or remove items to match your project: auth provider, backend, state management, etc. -->

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- npm or yarn
- The **Expo Go** app on your phone, or an Android/iOS emulator

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <your-project-folder>

# Install dependencies
npm install
```

### Environment variables

If your app uses an auth or backend service, create a `.env` file in the project root:

```env
# Example — replace with your own keys
EXPO_PUBLIC_API_KEY=your_key_here
```

### Run the app

```bash
npx expo start
```

Then:

- Scan the QR code with **Expo Go** (Android) or the Camera app (iOS)
- Press `a` to open an Android emulator
- Press `i` to open an iOS simulator

## Project Structure

```
.
├── app/                # Screens and routes (Expo Router)
├── components/         # Reusable UI components
├── constants/          # Theme colors and shared constants
├── assets/             # Images and illustrations
├── screenshots/        # App screenshots used in this README
└── README.md
```

<!-- Adjust the folders above to match your actual structure. -->

## Roadmap

- [ ] Edit existing tasks
- [ ] Due dates and reminders
- [ ] Task categories / projects
- [ ] Dark mode
- [ ] Cloud sync

## Contributing

Contributions are welcome. Fork the repo, create a feature branch, and open a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
