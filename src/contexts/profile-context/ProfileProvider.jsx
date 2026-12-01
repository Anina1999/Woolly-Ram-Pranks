import ProfileContext from './ProfileContext';

import useAuthContext from '../auth-context/useAuthContext';

import { updateAvatarUrl, uploadAvatar } from '../../services';

import useProfileData from '../../hooks/useProfileData';

export default function ProfileProvider({ children }) {
    const { user } = useAuthContext();
    const { profile, isLoading, error, reloadProfile, setProfile } = useProfileData(user ? user.id : null);

    const changeAvatar = async (photo) => {
        const avatarUrl = await uploadAvatar(user.id, photo);
        const updatedProfile = await updateAvatarUrl(user.id, avatarUrl);
        setProfile(updatedProfile);
    };

    return (
        <ProfileContext.Provider value={{ profile, isLoading, error, reloadProfile, changeAvatar }}>
            {children}
        </ProfileContext.Provider>
    );
}
