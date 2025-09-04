import React from 'react';
import { Card, Typography, Button, Box } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import ShareIcon from '@mui/icons-material/Share';
const Detail = () => {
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
        How To Keep AI From Making Us Stupid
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
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVmISewlE2UcwhVqPq61el-s41gvyYxKdAOQ&s"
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
        Proven Tactics to Scale SMB Software Companies in Competitive Markets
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
        Gain market share, boost customer acquisition, and improve operational strength. Get the SMB
        Software Playbook for Expansion & Growth now — essential reading for growing tech firms.
        Free Download. AI has become central to much of what we do, but as we rely on it more, we are
        bleeding related skills. Just as calculators made memorizing multiplication tables feel
        unnecessary, smartphones have rendered cursive practically obsolete, and services like Lyft
        and Uber have led many young people to skip learning to drive. Now, with AI, the implication
        is we don’t really need to think, and that’s a problem. We do need to think critically.
        Otherwise, we risk becoming dependent on those who feed us their version of the truth, and
        that likely won’t end well. Let’s talk about the risks of outsourcing too much thinking to AI
        — and we’ll close with my Product of the Week: a new hybrid ceramic line from Mother’s to keep
        your car looking shiny and new for summer get-togethers and car shows.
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
        The Siren Song of Convenience Weakens Thinking
      </Typography>
      <Typography
        variant="body1"
        sx={{
          fontFamily: 'Verdana, sans-serif',
          fontSize: '1.2rem',
          lineHeight: 1.8,
        }}
      >
        The allure of AI is undeniable. It drafts emails, summarizes lengthy reports, generates code
        snippets, and even whips up images faster than you can say “neural network.” This
        unprecedented convenience, however, carries a subtle but potent risk. A study from MIT has
        highlighted concerns that overuse of AI tools might be degrading our thinking capabilities.
        That degradation is the digital equivalent of using a GPS so much that you forget how to read
        a map. Suddenly, your internal compass points vaguely toward convenience and not much else.
        When we offload critical cognitive tasks entirely to AI, our muscles for those tasks can begin
        to atrophy, leading to cognitive offloading. Why fact-check if the AI “knows?” Why brainstorm
        if it can generate a list of ideas in seconds? Why labor over a perfect sentence when the AI
        can spit out a passable one? Our brains, being inherently lazy (or rather, efficient), are all
        too eager to take the path of least resistance. This outsourcing of thinking can lead to a
        decline in analytical skills, critical judgment, and creative problem-solving. We become
        proficient at prompting, but perhaps less so at thinking.
      </Typography>
    </Card>
  );
};

export default Detail;