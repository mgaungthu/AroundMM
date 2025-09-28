import { View, Text } from 'react-native';


export default function Rating({ value, count }: { value?: number; count?: number }) {
if (!value) return null;
return (
<View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
<Text style={{ color: '#FBBF24', fontWeight: 'bold' }}>★ {value.toFixed(1)}</Text>
{typeof count === 'number' && (
<Text style={{ color: '#9CA3AF' }}>({count})</Text>
)}
</View>
);
}