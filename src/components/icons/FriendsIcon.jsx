import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../../styles/theme';

export default function FriendsIcon() {
    return (
        <Svg width={26} height={24} viewBox='0 0 26 24'>
            <Circle cx={9} cy={8} r={3.6} fill='none' stroke={colors.actionText} strokeWidth={2.2} />
            <Path
                d='M2.5 20c1.2-3.6 3.6-5.4 6.5-5.4s5.3 1.8 6.5 5.4'
                fill='none'
                stroke={colors.actionText}
                strokeWidth={2.2}
                strokeLinecap='round'
            />
            <Circle cx={18} cy={8.5} r={3} fill='none' stroke={colors.actionText} strokeWidth={2.2} />
            <Path
                d='M17.5 14.4c2.8 0 4.9 1.6 6 5'
                fill='none'
                stroke={colors.actionText}
                strokeWidth={2.2}
                strokeLinecap='round'
            />
        </Svg>
    );
}
