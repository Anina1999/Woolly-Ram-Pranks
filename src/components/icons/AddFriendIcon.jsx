import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../../styles/theme';

export default function AddFriendIcon() {
    return (
        <Svg width={22} height={22} viewBox='0 0 24 24'>
            <Circle cx={10} cy={8} r={4} fill='none' stroke={colors.textOnPrimary} strokeWidth={2.4} />
            <Path
                d='M3 20c1.3-3.8 3.9-5.8 7-5.8 1.6 0 3 .5 4.2 1.4'
                fill='none'
                stroke={colors.textOnPrimary}
                strokeWidth={2.4}
                strokeLinecap='round'
            />
            <Path d='M19 13 v7 M15.5 16.5 h7' stroke={colors.textOnPrimary} strokeWidth={2.6} strokeLinecap='round' />
        </Svg>
    );
}
