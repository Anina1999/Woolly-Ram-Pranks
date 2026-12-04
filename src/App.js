import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import RootNavigator from './navigation/RootNavigator';

import AuthProvider from './contexts/auth-context/AuthProvider';
import FriendsProvider from './contexts/friends-context/FriendsProvider';
import ProfileProvider from './contexts/profile-context/ProfileProvider';
import RoomsProvider from './contexts/rooms-context/RoomsProvider';

import useGameFonts from './hooks/useGameFonts';


export default function App() {
	const fontsLoaded = useGameFonts();

	if (!fontsLoaded) {
		return null;
	}

	return (
		<GestureHandlerRootView style={styles.root}>
			<StatusBar style='dark' />
			<AuthProvider>
				<ProfileProvider>
					<RoomsProvider>
						<FriendsProvider>
							<NavigationContainer>
								<RootNavigator />
							</NavigationContainer>
						</FriendsProvider>
					</RoomsProvider>
				</ProfileProvider>
			</AuthProvider>
		</GestureHandlerRootView>
	);
}

const styles = StyleSheet.create({
	root: {
		flex: 1,
	},
});
