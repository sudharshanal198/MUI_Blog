import React from 'react';
import { Card, Typography, Button, Box } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import ShareIcon from '@mui/icons-material/Share';
const Details = () => {
  return (
<Card sx={{ padding: 2 }}>
      <Typography
        variant="h4"
        gutterBottom
        color="primary"
        textAlign="center"
        sx={{
          fontFamily: 'Georgia, serif',
          fontSize: '2.5rem',
          fontWeight: 'bold',
        }}
      >
      Calling all TechSpot readers, megafans, and boosters, we can use your help!
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: 1 }}>
  <Button
    variant="outlined"
    startIcon={<LinkedInIcon />}
    size="small"
    sx={{ textTransform: 'none' }}
  >
    Connect
  </Button>
  <Button
    variant="outlined"
    startIcon={<FacebookIcon/>}
    size="small"
    color="success"
    sx={{ textTransform: 'none' }}
  >
    Share
  </Button>
  <Button
    variant="outlined"
    startIcon={<ShareIcon/>}
    size="small"
    color="warning"
    sx={{ textTransform: 'none' }}
  >
   Share
  </Button>
</Box>

      <img
        src="https://www.techspot.com/images2/news/bigimage/2022/05/2022-05-13-image-18-j.webp"
        alt="Blog"
        style={{ maxWidth: '100%', height: 'auto', margin: '20px 0' }}
      />
      <Typography
        variant="h6"
        color="primary"
        sx={{
          fontFamily: 'Arial, sans-serif',
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: 2,
        }}
      >
        We want your honest assessment of what you like and enjoy about the site
      </Typography>
      <Typography
        variant="body1"
        sx={{
          fontFamily: 'Verdana, sans-serif',
          fontSize: '1.2rem',
          lineHeight: 1.8,
          marginBottom: 4,
        }}
      >
       Hey there TechSpot readers! If you've been coming to our site for a few weeks, a few months, or many, many years, then you know we're all about tech enthusiast content,
        PC hardware reporting, reviews and useful resources around those interests
        </Typography>
        
        <Typography variant='body1' sx={{fontFamily: 'Verdana, sans-serif',
          fontSize: '1.2rem',
          lineHeight: 1.8,
          marginBottom: 4,}}>
        We are not perfect, but we strive to produce enthusiast-driven content that is fair, accurate and honest. These days there are infinite places from where you can get your daily dose of tech, 
        but evidently not all publications are the same, and we appreciate your continued trust and support.
      </Typography>

      <Typography
        variant="h4"
        gutterBottom
        sx={{
          fontFamily: 'Georgia, serif',
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: 2,
        }}
      >
      As for the reason why we need this...
      </Typography>
      <Typography
        variant="body1"
        sx={{
          fontFamily: 'Verdana, sans-serif',
          fontSize: '1.2rem',
          lineHeight: 1.8,
          marginBottom:4,
        }}
      >
       It turns out that more and more when you Google something, users are presented with "frequently asked questions" about the legitimacy of a certain website. And Google tends to rely on the sites above to present users with some form of user gathered feedback, even if it's not representative of the actual website experience.
        When we offload critical cognitive tasks entirely to AI, our muscles for those tasks can begin
        to atrophy, leading to cognitive offloading. Why fact-check if the AI “knows?” Why brainstorm
        if it can generate a list of ideas in seconds? Why labor over a perfect sentence when the AI
        can spit out a passable one? Our brains, being inherently lazy (or rather, efficient), are all
        too eager to take the path of least resistance. This outsourcing of thinking can lead to a
        decline in analytical skills, critical judgment, and creative problem-solving. We become
        proficient at prompting, but perhaps less so at thinking.
      </Typography>

      <Typography variant='body1' sx={{fontFamily: 'Verdana, sans-serif',
          fontSize: '1.2rem',
          lineHeight: 1.8,
          marginBottom:4}}>
        We are not perfect, but we strive to produce enthusiast-driven content that is fair, accurate and honest. These days there are infinite places from where you can get your daily dose of tech, but evidently not all publications are the same, and we appreciate your continued trust and support.

You can help us by reviewing TechSpot in a handful of websites that are dedicated to gathering feedback from visitors. Sites such as Trustpilot, WOT, and Safe Web rely on user reviews to "rate" if a website is safe, trustworthy, and if it offers good content. Please take the time to write a short paragraph about your experience with TechSpot, why you trust us, what you like about the site, or so forth. Pick any of the sites below (or all of them) and post there...
      </Typography>
      <img
        src="https://www.techspot.com/images2/news/bigimage/2022/03/2022-03-24-image-43-j_1100.webp"
        alt="Blog"
        style={{ maxWidth: '100%', height: 'auto', margin: '20px 0' }}
      />

      <Typography variant='body1' sx={{fontFamily: 'Verdana, sans-serif',
          fontSize: '1.2rem',
          lineHeight: 1.8,
          marginBottom:4}}>
        <Typography variant='body1' sx={{fontFamily: 'Verdana, sans-serif',
          fontSize: '1.2rem',
          lineHeight: 1.8,
          marginBottom:4}}>
        We are not perfect, but we strive to produce enthusiast-driven content that is fair, accurate and honest. These days there are infinite places from where you can get your daily dose of tech, but evidently not all publications are the same, and we appreciate your continued trust and support.

You can help us by reviewing TechSpot in a handful of websites that are dedicated to gathering feedback from visitors. Sites such as Trustpilot, WOT, and Safe Web rely on user reviews to "rate" if a website is safe, trustworthy, and if it offers good content. Please take the time to write a short paragraph about your experience with TechSpot, why you trust us, what you like about the site, or so forth. Pick any of the sites below (or all of them) and post there...
      </Typography>ites that are dedicated to gathering feedback from visitors. Sites such as Trustpilot, WOT, and Safe Web rely on user reviews to "rate" if a website is safe, trustworthy, and if it offers good content. Please take the time to write a short paragraph about your experience with TechSpot, why you trust us, what you like about the site, or so forth. Pick any of the sites below (or all of them) and post there...
      </Typography>


    </Card>
  );
};

export default Details;