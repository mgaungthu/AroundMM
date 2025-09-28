import { View, Text, Image, Pressable } from 'react-native';
import { Listing } from '../types';

import Rating from './Rating';


export default function ListingCard({ item, onPress }: { item: Listing; onPress?: () => void }) {
// const img = item.images?.[0] || 'https://picsum.photos/400/240';
return (
<Pressable onPress={onPress} style={{ }}>
{/* <Image source={{ uri: img }} style={{ width: '100%', height: 160 }} />
<View style={{ padding: spacing(1.5) }}>
<Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
{!!item.address && <Text style={{ color: colors.subtext, marginTop: 4 }} numberOfLines={1}>{item.address}</Text>}
<View style={{ marginTop: 8 }}>

</View>
</View> */}
</Pressable>
);
}