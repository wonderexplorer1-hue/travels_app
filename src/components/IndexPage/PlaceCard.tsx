import { Card, CardContent, Typography } from "@mui/material";
import { ContentType } from "~/utils/types";

export default function PlaceCard (
    { content }: 
    { content: ContentType}
) {
    return (
        <Card className='mb-2'>
            <CardContent>
                <Typography className='text-2xl font-bold'>
                    {content.location}
                </Typography>

                <Typography className='text-lg'>
                    {content.shortDesc}
                </Typography>
            </CardContent>
        </Card>
    );
};