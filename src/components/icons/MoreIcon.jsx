import Svg, { Circle } from 'react-native-svg';

import { colors } from '../../styles/theme';

export default function MoreIcon() {
    return (
        <Svg width={20} height={20} viewBox='0 0 24 24'>
            <Circle cx={12} cy={5} r={2.2} fill={colors.muted} />
            <Circle cx={12} cy={12} r={2.2} fill={colors.muted} />
            <Circle cx={12} cy={19} r={2.2} fill={colors.muted} />
        </Svg>
    );
}
