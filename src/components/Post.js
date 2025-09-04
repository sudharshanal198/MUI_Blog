import { Button, Card, CardActions, CardContent, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
const Post = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        padding: 2,
      }}
    >
      <Card
        sx={{
          fontWeight: 'bold',
          flex: 1,
          backgroundImage:
            'url("https://www.techspot.com/images2/news/bigimage/2023/08/2023-08-17-image-3-j.webp")',
          color: 'white',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          padding: 2,
        }}
      >
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Keeping Our Minds Sharp in the Age of AI
          </Typography>
          <Typography sx={{ fontSize: '1.4rem', marginTop: 2 }}>
           To say artificial intelligence is a "touchy subject" would be an understatement.
            While some people view AI as a useful tool that makes everyday tasks easier, others see it as a hindrance. Though AI does have its upsides, it is also not without its flaws. This includes, but is not limited to, inaccuracies, false information, and possible negative effects on employment.
          </Typography>
        </CardContent>
        <CardActions>
          <Button component={Link} to="/detail" variant="contained" color="primary">
            Read more
          </Button>
        </CardActions>
      </Card>
      <Card
        sx={{
          flex: 1,
          backgroundImage:
            'url("https://www.techspot.com/images2/news/ts3_thumbs/2021/02/2021-02-04-ts3_thumbs-6a0-small.jpg")',
          color: 'white',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          padding: 2,
        }}
      >
        <CardContent>
          <Typography variant="h4" > Lessons from the Guard Tower PC</Typography>
          <Typography>Hey there TechSpot readers! If you've been coming to our site for a few weeks, a few months, or many, many years, then you know we're all about tech enthusiast content, PC hardware reporting, reviews and useful resources around those interests.

We are not perfect, but we strive to produce enthusiast-driven content that is fair, accurate and honest. These days there are infinite places from where you can get your daily dose of tech, but evidently not all publications are the same, and we appreciate your continued trust and support.

</Typography>
        </CardContent>
        <CardActions>
          <Button component={Link} to="/details" variant="contained" color="primary">
            Read more
          </Button>
        </CardActions>
      </Card>
    </Box>
  );
};

export default Post;