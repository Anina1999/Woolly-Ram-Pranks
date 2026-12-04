# Woolly Ram Pranks

Woolly Ram Pranks is a co-op mobile game for up to 5 players. Each player is a ram who sneaks around a farm, completes missions and pulls pranks without getting caught by the dog and the shepherd.

This is my exam project for the SoftUni React Native course. The game itself comes after the exam. For now the app has everything around it: accounts, a profile with a photo, rooms where players get ready for a game, friends and a leaderboard.

## Download the APK

[Download woolly-ram-pranks.apk](https://github.com/Anina1999/Woolly-Ram-Pranks/releases/download/v1.0.0/woolly-ram-pranks.apk) (Android, version 1.0.0)

## Run the project

You need Node.js and the Expo Go app on an Android phone, or an Android emulator.

1. Clone the repo and open the folder

    ```
    git clone https://github.com/Anina1999/Woolly-Ram-Pranks.git
    cd Woolly-Ram-Pranks
    ```

2. Install the packages

    ```
    npm install
    ```

3. Create a `.env` file in the root folder with the Supabase URL and key

    ```
    EXPO_PUBLIC_SUPABASE_URL=https://ryxnaxlfmyfwdmkeksee.supabase.co
    EXPO_PUBLIC_SUPABASE_KEY=sb_publishable_xTtc16dbv4tM73AlcS4Pyg_r5g-w2Yk
    ```

4. Start the app

    ```
    npx expo start
    ```

    Scan the QR code with Expo Go, or press `a` to open the Android emulator.

Run the tests with `npm test`.

The database is in `supabase/schema.sql` and the sample data is in `supabase/seed.sql`.

## Functional Guide

### 1. Project Overview

Application Name: Woolly Ram Pranks

Category: Game (co-op multiplayer)

Main Purpose: The app is where players meet before a game. They make an account, set up a profile with a photo, then create or join a room and get ready together.

### 2. User Access & Permissions

Guest (not logged in): only the Welcome, Login and Register screens.

Logged-in user:
- Tabs: Lobby, Rooms, Profile, Leaderboard
- Details screen: Waiting room (one room by its id)
- Other screens: Create room, Friends, Settings
- Create: a room, joining a room, a friend request
- Edit: the profile photo, the room settings (host only), Ready, accepting a friend request
- Delete: leaving a room, declining or removing a friend

### 3. Authentication & Session Handling

Supabase Auth with email and password. `login`, `register` and `logout` are in `AuthProvider`, and the screens use them through `useAuthContext`.

Authentication Flow:
1. On start, `useAuthSession` reads the saved session while a Loading screen shows.
2. With a session the app loads my profile and opens the tabs. Without one it opens Welcome.
3. After login or register, `onAuthStateChange` gets the new session and the app opens the tabs. Register first checks that the player name is free, and the `handle_new_user` trigger creates the profile.
4. Log out in Profile deletes the session and goes back to Welcome.

Session Persistence:
The session is kept in `largeSecureStore`: encrypted with AES in AsyncStorage, with the key in SecureStore, because the session is too big for SecureStore alone. After a restart Supabase reads it from there, so I stay logged in.

### 4. Navigation Structure

Root Navigation Logic:
`RootNavigator` (native stack) shows the screens by the auth state:
- no user: `AuthNavigator` (Welcome, Login, Register)
- logged in: `AppNavigator` plus Create room, Waiting room, Friends and Settings
- logged in, but the profile can't load: `ProfileError`

The inner screens are not in the navigator until there is a session, so a guest can't reach them.

Main Navigation: `AppNavigator` is a bottom tab navigator with Lobby, Rooms, Profile and Leaderboard.

Nested Navigation: the tabs and the auth stack are nested in the root stack. Create room, Waiting room, Friends and Settings open over the tabs. Room details, Find a room and Change photo are windows (`Modal`), not screens.

### 5. List → Details Flow

List / Overview Screen:
The Rooms tab shows the rooms from the database in a `FlatList`, with filter chips at the top and pull-to-refresh.

Details Screen:
Tapping a room joins it and opens the Waiting room with `navigation.navigate('WaitingRoom', { roomId })`. The Waiting room reads `roomId` from `route.params` and shows that room and its players. If a room can't be joined, the tap opens its Room details window instead.

### 6. Data Source & Backend

Backend Type: Real backend, Supabase.
- Database (Postgres): `profiles`, `rooms`, `room_players`, `room_codes`, `friendships` and `game_results`, plus the `player_stats` view for the leaderboard. Every table has Row Level Security policies.
- Auth: email and password.
- Storage: the `avatars` bucket for profile photos.

All requests are in `src/services`. The schema is in `supabase/schema.sql`.

### 7. Data Operations (CRUD)

Read (GET): rooms and their players (Rooms, Waiting room), my profile and stats (Profile), friends and requests (Friends), the leaderboard (Leaderboard).

Create (POST): Create room adds the room and me as its host. Join adds me to a room. Add friend sends a friend request. A new profile photo is uploaded to Storage.

Update / Delete:
- Update: the host changes the room settings, a player presses Ready, a friend request is accepted, the profile gets the new photo URL.
- Delete: Leave removes me from the room. Decline and Remove delete a friendship.
- After every change the app loads the data from the server again, so the screen shows what is in the database.

### 8. Forms & Validation

Forms Used:
- Login: email, password
- Register: player name, email, password, confirm password
- Create room: room name, Private room switch, Max players and Difficulty steppers
- Find a room and Room details: room code
- Add friend: search by player name

Besides text, the app uses a custom switch (`ToggleSwitch`), steppers (Create room, Waiting room) and sliders (Settings).

### 9. Validation Rules

The validation is my own code in `src/utils` (`validateLogin`, `validateRegister`, `getEmailError`), with Jest tests. Errors show under each field after the first submit.

- Player name: required, no spaces, only letters, numbers or _, 3-16 characters, not taken by another player
- Email: required, no spaces, valid format, no existing account with it
- Password: no spaces, at least 8 characters
- Confirm password: must match the password

### 10. Native Device Features

Used Native Feature: Camera / Image Picker (`expo-image-picker`)

Usage Description:
The camera button on the Profile avatar opens the Change photo window with Take a photo and Choose from gallery. The photo is cropped to a square, uploaded to the `avatars` bucket and shown as my profile photo instead of the ram. The camera asks for permission. The gallery doesn't, because Android's photo picker gives the app only the one photo I pick.

### 11. Typical User Flow

1. I register, or log in if I already have an account.
2. In the Lobby I tap Play Co-op to see the rooms, or Create a room.
3. I create a room and land in its Waiting room as the host. Or I join a room from the list, or with its code.
4. In the Waiting room the players press Ready. As the host I can change the settings and share the code of a private room.
5. When there are at least 2 players and everyone is ready, the host taps Start game. For now it shows "Game coming soon".
6. In Profile I change my photo, see my stats and open Friends to add friends. The Leaderboard shows the best players.
7. I leave the room with Leave, and log out from Profile.

### 12. Error & Edge Case Handling

Authentication errors:
- "Wrong email or password.", "That name is taken." and "That email already has an account." show under the form or the field.
- If the server doesn't answer, a "Can't reach the farm" box shows with Try again.

Network or data errors:
- If a list can't load (rooms, friends, leaderboard), the screen shows an error with Try again.
- If a change fails (create, join, Ready, settings, leave, photo), a short message shows next to its button, and the old data stays.
- The server also checks every join, so an old list can't let me into a full, playing or private room. The reason shows in a "Couldn't join" window.
- Offline, an icon shows in the header, the buttons that change data are disabled, and the data reloads when the connection comes back.
- If my profile can't load after login, the ProfileError screen shows with Try again and Log out.

Empty or missing data:
- Empty lists show a message: "No rooms yet" (with a Create a room button), "No friends yet", "No games yet".
- A new player sees 0 in the Profile stats.
- If a room is gone, the Waiting room shows "Room not found".

### Not final yet

- Settings is a design placeholder. The sliders and switches work, but they don't change anything yet, because there is no game sound, vibration or notifications. Language, Help & support and Privacy & terms don't open anything yet. Only the version number is real.
- The Leaderboard and the Profile stats come from the server, but the games are sample games for the seed players. A new player has 0 games until the game saves real results.
- The Waiting room doesn't update live. To see changes, pull down or tap refresh. Live updates with Supabase Realtime come after the exam.

## Development log

<details>
<summary>Show the development log</summary>

### Setup

<details>
<summary>Steps to set up the project</summary>

- [x] Create the Expo app "npx create-expo-app@latest . --template blank@latest"
- [x] Add the README
- [x] Rename the app to Woolly Ram Pranks

</details>

<details>
<summary>Steps to add the icons</summary>

- [x] Install Feather icons for the screens "npx expo install @expo/vector-icons"
- [x] Add PNG tab icons to the tabs
- [x] Install SVG support "npx expo install react-native-svg"
- [x] Add LockIcon to the LockedModeCard
- [x] Add LockIcon before the name of a private room on the RoomCard

</details>

<details>
<summary>Steps to add the fonts</summary>

- [x] Install the fonts "npx expo install expo-font @expo-google-fonts/lilita-one @expo-google-fonts/nunito-sans"
- [x] Create useGameFonts hook for loading Lilita One and Nunito Sans fonts

</details>

<details>
<summary>Steps to connect Supabase</summary>

- [x] Install Supabase "npx expo install @supabase/supabase-js"
- [x] Create profiles, rooms and room_players tables in Supabase
- [x] Add sample players and rooms
- [x] Load rooms and players
- [x] Create a room and join it as the host

</details>

### Navigation

<details>
<summary>Steps to add navigation with React Navigation</summary>

- [x] Install React Navigation "npm install @react-navigation/native"
- [x] Install its native dependencies "npx expo install react-native-screens react-native-safe-area-context"
- [x] Install the bottom tabs "npm install @react-navigation/bottom-tabs"
- [x] Install the native stack "npm install @react-navigation/native-stack"
- [x] Add the RootNavigator with native bottom tabs and render it in App
- [x] Add the Lobby, Rooms, Profile and Leaderboard tabs
- [x] Always show the tab labels
- [x] Move the tabs to AppNavigator and make the RootNavigator a native stack

</details>

<details>
<summary>Steps to style the tab bar and status bar</summary>

- [x] Add style to the tab bar
- [x] Use dark status bar icons

</details>

<details>
<summary>Steps to move between the screens</summary>

- [x] Open the Rooms tab from Play Co-op
- [x] Open the Profile tab from the player name in the Lobby
- [x] Open Create room from Rooms
- [x] Replace Create room with the Waiting room after Create
- [x] Open only the rooms that are waiting
- [x] Connect the back button to navigation in the Waiting room
- [x] Go back with Leave in the Waiting room
- [x] Go back to Rooms from the Waiting room

</details>

### Lobby

<details>
<summary>Steps to add the mode cards and buttons</summary>

- [x] Add the Co-op mode card
- [x] Add the LockedModeCard component for Competitive and Hybrid
- [x] Add style to the header and title
- [x] Add style to the Co-op mode card
- [x] Use Lilita One and Nunito Sans
- [x] Add style to the LockedModeCard
- [x] Add style to the Play Co-op and Create a room buttons
- [x] Add the scene background to the Lobby

</details>

### Rooms

<details>
<summary>Steps to add the header and tabs</summary>

- [x] Add the header with the refresh button
- [x] Add the All and Waiting filter chips
- [x] Add the Create room button at the bottom
- [x] Add style to the header
- [x] Add style to the panel and filter chips
- [x] Add GameButton component for Create room
- [x] Filter the rooms with the All and Waiting chips
- [x] Refresh the rooms by pulling the list down
- [x] Refresh the rooms with the refresh button
- [x] Move Create room to the header and add Find a room at the bottom
- [x] Add the green round Create room button to the header
- [x] Fit the four tabs on one row and show the rooms count above the list
- [x] Add the scene background to Rooms

</details>

<details>
<summary>Steps to add the RoomCard</summary>

- [x] Add the rooms list with the RoomCard component
- [x] Show the difficulty on the RoomCard
- [x] Add the RamAvatar component to the RoomCard
- [x] Add Badge component for the WAITING and PLAYING status
- [x] Add style to the RoomCard
- [x] Add difficulty colour to the RoomCard
- [x] Match the RoomCard spacing, host line and max players text to the design
- [x] Add the brown corner with "i" to the RoomCard
- [x] Show the current host and their ram on the RoomCard

</details>

<details>
<summary>Steps to show my room</summary>

- [x] Add the "You're in a room" bar
- [x] Show YOU'RE IN on the card of my room
- [x] Add the Already in a room window
- [x] Add style to the You're in a room bar
- [x] Add gold border and YOU'RE IN badge to the card of my room
- [x] Add dizzy pose to the Ram
- [x] Add style to the Already in a room window
- [x] Go back to my room with Return
- [x] Keep the card of my room open when it is full
- [x] Go to my room from the Already in a room window
- [x] Disable Create room while in a room
- [x] Hide the create and join hints in empty tabs while I'm in a room

</details>

<details>
<summary>Steps to add Room details and join a room</summary>

- [x] Add the Room details button and window
- [x] Show the room, its players and Join room in Room details
- [x] Add style to the Room details window
- [x] Close the windows by tapping outside
- [x] Join a room with Join room in Room details
- [x] Join a room by tapping its card, or open its details when it can't be joined
- [x] Save the player in the room on Join and show Couldn't join on error
- [x] Show Joining on the room card and in Room details while joining
- [x] Check on the server that the room can be joined
- [x] Reload the rooms after the server refuses a join
- [x] Show a room code field in Room details of a private room
- [x] Paste the code and join a private room from Room details
- [x] Add style to the room code field in Room details

</details>

<details>
<summary>Steps to add the Find a room window</summary>

- [x] Add the window with the search tabs and a room name field
- [x] Show the rooms as rows
- [x] Add the Code tab with the room code field and Join room
- [x] Add the yellow Find a room button with a magnifier
- [x] Add style to the window
- [x] Add style to the room rows
- [x] Search the rooms by name
- [x] Join a room or open its details from the results
- [x] Join a private room with its code
- [x] Disable Find a room while I am in a room
- [x] Change the room code to the ABC-1234 format
- [x] Check the room code on the server
- [x] Hide the code error as soon as I type or change the tab
- [x] Add style to the Code tab
- [x] Show the room code field in red on an error
- [x] Disable Join room until the room code is complete
- [x] Keep the Find a room window above the keyboard
- [x] While the code is checked make the Join room button gray
- [x] Show a spinner on Join room while the code is checked
- [x] Join any room with its code, not only a private one

</details>

<details>
<summary>Steps to add friends' and private rooms</summary>

- [x] Add the Friends filter chip
- [x] Show FRIEND next to the host on the RoomCard
- [x] Style FRIEND badge on RoomCard
- [x] Show the rooms hosted by friends with the Friends chip, private rooms included
- [x] Add the Private tab and its empty state
- [x] Make the private room cards light purple
- [x] Players cannot join private rooms
- [x] Show friends' private rooms only in the Private tab, not in Friends
- [x] Show all private rooms in the Private tab, mine included
- [x] Load my friends from Supabase for the Friends tab
- [x] Reload my friends too when I refresh Rooms or Profile

</details>

<details>
<summary>Steps to add the loading, empty and error states</summary>

- [x] Add empty state for no rooms and no friends' rooms
- [x] Show empty state for no waiting rooms
- [x] Show a loading message while the rooms load
- [x] Show an error message with Try again when the rooms can't load
- [x] Add style to the empty state
- [x] Add sleeping dog to the empty state
- [x] Add a spinner and skeleton cards to the loading state
- [x] Add style to the error state with dizzy ram and Try again
- [x] Add a Create a room button to the empty tabs
- [x] Add style to the Create a room button in the empty tabs
- [x] Show an error in the Friends tab when my friends can't load

</details>

### Create room

<details>
<summary>Steps to add the room settings</summary>

- [x] Add the Create room screen and open it from the Lobby
- [x] Add Max players and Difficulty
- [x] Add the Meadow Farm level card
- [x] Add style to the screen
- [x] Add the own header with the back button
- [x] Add a shadow to the cards in both Waiting room and Create room
- [x] Add style and the barn icon to the Meadow Farm card
- [x] Change Max players with the stepper
- [x] Change the difficulty with the arrows
- [x] Disable the stepper buttons at the end of the range
- [x] Add the scene background to Create room

</details>

<details>
<summary>Steps to add the room name and Create</summary>

- [x] Add the Room name field
- [x] Add the Private room switch
- [x] Add style to the Room name field
- [x] Add the error state with ErrorIcon to the Room name field
- [x] Style the error message under Create
- [x] Add style to the Private room switch with own ToggleSwitch
- [x] Count the Room name characters up to 24
- [x] Check the Room name length on Create
- [x] Ask to leave the current room first on Create
- [x] Create a private room with the Private room switch
- [x] Scroll the form above the keyboard to reach Create
- [x] Show a spinner on Create while the room is created
- [x] Hide the keyboard on Create so the error is not covered
- [x] Make the Private room switch easier to tap

</details>

### Waiting room

<details>
<summary>Steps to add the header</summary>

- [x] Add the Waiting room screen and open it from Rooms with the room id
- [x] Show the room name and host
- [x] Show mode, map and difficulty in the header
- [x] Add the own header with the back button
- [x] Add difficulty pips to both Waiting room and RoomCard
- [x] Install the clipboard "npx expo install expo-clipboard"
- [x] Show the code of a private room with a Copy button
- [x] Add style to the private room code bar
- [x] Show a Public bar in public rooms
- [x] Show the code bar only to the host and add the room type badge and the settings button to Players
- [x] Add style to the room type badge and make the player rows lower
- [x] Add the scene background to the Waiting room

</details>

<details>
<summary>Steps to add the room settings</summary>

- [x] Add the Max players and Difficulty panel
- [x] Add style to the Stepper
- [x] Add style to the Max players and Difficulty settings
- [x] Add style to the host and guest panels
- [x] Let the host change Max players and difficulty
- [x] Add the Private room setting to the host panel
- [x] Add style to the Private room setting
- [x] Save the room settings on the server
- [x] Disable the room settings while they are saved
- [x] Move the room settings into a Room settings window opened with the gear button
- [x] Save the room settings only after Done
- [x] Add style to the Room settings window

</details>

<details>
<summary>Steps to add the players list</summary>

- [x] Add the players list with the PlayerRow component
- [x] Add Invite a friend row
- [x] Show open and closed seats
- [x] Show the ram avatar of each player
- [x] Add style to the PlayerRow
- [x] Add style to the open and closed player slots
- [x] Add style to the players card
- [x] Ask to invite a friend when the host is alone

</details>

<details>
<summary>Steps to add the room chat</summary>

- [x] Add the Room chat with a Coming soon note
- [x] Add style and icons to the Room chat

</details>

<details>
<summary>Steps to add Ready and Start game</summary>

- [x] Add Leave room, Ready and Start game buttons
- [x] Show different buttons for the host and the guest
- [x] Show how many rams are ready
- [x] Add style to the Leave, Start game and Ready buttons
- [x] Toggle ready with the Ready button
- [x] Show room status from the players
- [x] Disable Start game until everyone is ready
- [x] Save Ready on the server
- [x] Show only the connection error in the Waiting room when offline
- [x] Show I’m ready or Ready! on the guest button with the ReadyButton component
- [x] Add style to the ReadyButton
- [x] Ask the guest to tap I’m ready in the room status
- [x] Show a Game coming soon message on Start game

</details>

<details>
<summary>Steps to leave the room</summary>

- [x] Ask before leaving the room
- [x] Add style to the Leave confirm window
- [x] Add ready to leave pose to the Ram
- [x] Add LeaveRoomPicture to the Leave confirm window
- [x] Go back after confirming Leave
- [x] Remove the player from the room after confirming Leave
- [x] Pass the host to the next player or delete the room when the host leaves if no other players
- [x] Leave the room on the server and pass the host on there
- [x] Show a spinner on Leave while leaving the room

</details>

<details>
<summary>Steps to refresh the room</summary>

- [x] Show an error message when the room can't refresh
- [x] Add refresh button and error message to Room not found
- [x] Add style to the refresh error message
- [x] Add ErrorIcon to the refresh error message
- [x] Refresh with the refresh button
- [x] Refresh by pulling it down

</details>

### Settings

<details>
<summary>Steps to add the Settings screen</summary>

- [x] Add the Settings screen and open it from the cog in the Lobby
- [x] Install expo-constants for the app version "npx expo install expo-constants"
- [x] Add the Sound, Gameplay and General sections and the app version to Settings
- [x] Add Vibration and Notifications switches to Settings
- [x] Install the slider "npx expo install @react-native-community/slider"
- [x] Add Music and Sound effects sliders to Settings
- [x] Add style and icons to Settings
- [x] Mute and unmute Music and Sound effects with their icon
- [x] Add style to muted Music and Sound effects
- [x] Add the scene background to Settings

</details>

### Profile

<details>
<summary>Steps to add the Profile screen</summary>

- [x] Show the ram, name, email and stats in Profile
- [x] Add style to the Profile avatar and name
- [x] Style profile stats, log out and add icons 
- [x] Open the Change photo window from the camera button on the avatar
- [x] Style change photo window
- [x] Install the image picker "npx expo install expo-image-picker"
- [x] Choose a profile photo from the gallery
- [x] Take a profile photo with the camera and show a message when camera access is off
- [x] Explain why the camera is needed before asking again
- [x] Add style to the camera access message and Open settings
- [x] Add the scene background to Profile
- [x] Show zero stats until games are saved
- [x] Load my stats from Supabase and pull down to refresh them

</details>

### Friends

<details>
<summary>Steps to add the Friends screen</summary>

- [x] Add the Friends button with the requests count to Profile
- [x] Add the Friends screen with my requests, my friends and the room each friend is in
- [x] Add style to the Friends screen and the requests badge

</details>

<details>
<summary>Steps to add a friend</summary>

- [x] Open the Add a friend window and search the players by username
- [x] Send a friend request with Add
- [x] Add style to the Add a friend window
- [x] Hide my friends from the Add a friend search

</details>

<details>
<summary>Steps to answer friend requests</summary>

- [x] Accept or decline a friend request
- [x] Tell me when a request I accept is already gone

</details>

<details>
<summary>Steps to remove a friend</summary>

- [x] Open the friend menu with the dots and remove a friend
- [x] Style friend menu

</details>

### Leaderboard

<details>
<summary>Steps to add the Leaderboard screen</summary>

- [x] Add the Leaderboard header and tabs
- [x] Show the top three on the podium
- [x] Show the other players and my row

</details>

<details>
<summary>Steps to style the Leaderboard</summary>

- [x] Add style to the Leaderboard header and tabs
- [x] Add style to the podium
- [x] Add style to the players list and my row
- [x] Add the farm background to the Leaderboard

</details>

<details>
<summary>Steps to add the Leaderboard behaviour</summary>

- [x] Sort the players by best time or by wins with the tabs
- [x] Load the leaderboard from Supabase and pull down to refresh it
- [x] Highlight my row in the list and pin it only when I'm not ranked yet
- [x] Show loading, error and empty states in the Leaderboard
- [x] Keep the error on screen with Trying… while Try again reloads Rooms and the Leaderboard

</details>

### Auth

<details>
<summary>Steps to add the auth screens</summary>

- [x] Add the Welcome screen and open Login and Register from it
- [x] Add Login form
- [x] Add Register form

</details>

<details>
<summary>Steps to style the auth screens</summary>

- [x] Style Welcome screen
- [x] Style Login screen
- [x] Add backgrounds to Login and Register
- [x] Style Register screen

</details>

<details>
<summary>Steps to validate the auth forms</summary>

- [x] Validate Login form
- [x] Validate Register form

</details>

<details>
<summary>Steps to log in with Supabase</summary>

- [x] Install "npx expo install expo-secure-store @react-native-async-storage/async-storage aes-js react-native-get-random-values"
- [x] Show the app only to logged-in players and keep them logged in
- [x] Log in with Supabase
- [x] Go to the next field and send the auth forms from the keyboard
- [x] Register with Supabase
- [x] Log out from Profile

</details>

<details>
<summary>Steps to use the logged-in player</summary>

- [x] Load my player profile and show an error when it can't load
- [x] Style the profile error screen
- [x] Show my own name, ram and email
- [x] Use my own account in rooms and reload them when I log in or out
- [x] Show my saved profile photo
- [x] Install the file system "npx expo install expo-file-system"
- [x] Save my profile photo in Supabase Storage
- [x] Add style to saving the profile photo
- [x] Show a loading screen while my player loads
- [x] Add style to the loading screen

</details>

### Offline

<details>
<summary>Steps to show the offline state</summary>

- [x] Install NetInfo "npx expo install @react-native-community/netinfo"
- [x] Show an offline icon in the header and explain it on long press
- [x] Disable joining and creating rooms when offline
- [x] Disable Ready, Leave and the room settings when offline
- [x] Disable friend requests, photo changes and Log out when offline
- [x] Reload the data when the connection comes back

</details>

### Tests

<details>
<summary>Steps to add unit tests</summary>

- [x] Install Jest and React Native Testing Library "npx expo install jest-expo jest @types/jest "--" --save-dev" and "npx expo install @testing-library/react-native "--" --save-dev"
- [x] Load icons in the tests - "npx expo install expo-asset"

</details>

### Animations

<details>
<summary>Steps to add animations and gestures</summary>

- [x] Install Reanimated and Gesture Handler "npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler"
- [x] Slide the switch knobs with Reanimated
- [x] Close the bottom sheets with a swipe down

</details>

</details>
