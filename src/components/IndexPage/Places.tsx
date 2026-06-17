import { ContentType } from "~/utils/types";
import PlaceCard from "./PlaceCard";

const places: ContentType[] = [
    {
        location: 'Ubud, Bali',
        shortDesc: `Ubud is a town in the uplands of Bali, Indonesia, known for its lush rice paddies,
         sacred temples, and vibrant arts and crafts scene.`,
        longDesc: `If you're looking to relax, Ubud offers a peaceful and serene atmosphere with
         plenty of opportunities for yoga, meditation, and spa treatments. You can also take a stroll 
         through the rice fields, explore the town's many galleries and artisan shops, or take a dip 
         in one of the town's many natural hot springs. `
    },
    {
        location: 'Coronado, California',
        shortDesc: `Ubud is a town in the uplands of Bali, Indonesia, known for its lush rice paddies,
         sacred temples, and vibrant arts and crafts scene.`,
        longDesc: `If you're looking to relax, Ubud offers a peaceful and serene atmosphere with
         plenty of opportunities for yoga, meditation, and spa treatments. You can also take a stroll 
         through the rice fields, explore the town's many galleries and artisan shops, or take a dip 
         in one of the town's many natural hot springs. `
    },
]


export default function Places () {
    return (
        <section className='h-2/4 w-full'>
            {places.map(place => (<PlaceCard content={place}/>))}
        </section>
    );
};