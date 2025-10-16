import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Button, Box } from '@mui/material';
import { styled } from '@mui/system';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import DownloadIcon from '@mui/icons-material/Download';
import { Link } from 'react-router-dom';


const HeroSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  textAlign: 'center',
  backgroundColor: '#f8f9fa',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center'
}));

const StepCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(4),
  borderRadius: '16px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
  },
}));

const IconContainer = styled(Box)(({ theme }) => ({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(3),
}));

const StepIcon = styled(Box)(({ theme }) => ({
  fontSize: '50px',
  color: 'white',
}));

const StartButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#4B0082',
  color: 'white',
  padding: '15px 40px',
  fontSize: '1.2rem',
  fontWeight: 'bold',
  borderRadius: '8px',
  boxShadow: '0 4px 15px rgba(75, 0, 130, 0.3)',
  marginTop: theme.spacing(6),
  '&:hover': {
    backgroundColor: '#3A0069',
    boxShadow: '0 6px 20px rgba(75, 0, 130, 0.4)',
  },
}));

function ResumeGeneratorPage() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold', 
              color: '#4B0082',
              fontSize: { xs: '2rem', md: '2.5rem' },
              mb: 3
            }}
          >
            Create a Job-Winning Resume in Minutes
          </Typography>
          
          <Typography 
            variant="h6" 
            component="p" 
            sx={{ 
              color: 'text.secondary', 
              maxWidth: '600px', 
              margin: '0 auto 40px',
              fontSize: { xs: '1rem', md: '1.2rem' }
            }}
          >
            Follow these simple steps to build a professional resume that stands out to employers
          </Typography>

          {/* Steps Cards - Side by Side */}
          <Grid container spacing={4} justifyContent="center" alignItems="stretch">
            {/* Step 1 Card - Left Side */}
            <Grid item xs={12} md={6}>
              <StepCard>
                <IconContainer sx={{ backgroundColor: '#4B0082' }}>
                  <StepIcon>
                    <AddCircleOutlineIcon fontSize="inherit" />
                  </StepIcon>
                </IconContainer>
                
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography 
                    variant="h5" 
                    component="h3" 
                    gutterBottom 
                    sx={{ fontWeight: 'bold', color: '#4B0082' }}
                  >
                    Step 1
                  </Typography>
                  
                  <Typography 
                    variant="h6" 
                    component="h4" 
                    gutterBottom 
                    sx={{ fontWeight: 'medium', mb: 2 }}
                  >
                    Add Your Information
                  </Typography>
                  
                  <Typography variant="body1" color="text.secondary" paragraph>
                    Fill in your personal details, work experience, education, and skills
                  </Typography>
                  
                  <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                    Add pre-written examples to each section
                  </Typography>
                </CardContent>
              </StepCard>
            </Grid>

            {/* Step 2 Card - Right Side */}
            <Grid item xs={12} md={6}>
              <StepCard>
                <IconContainer sx={{ backgroundColor: '#4B0082' }}>
                  <StepIcon>
                    <DownloadIcon fontSize="inherit" />
                  </StepIcon>
                </IconContainer>
                
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography 
                    variant="h5" 
                    component="h3" 
                    gutterBottom 
                    sx={{ fontWeight: 'bold', color: '#4B0082' }}
                  >
                    Step 2
                  </Typography>
                  
                  <Typography 
                    variant="h6" 
                    component="h4" 
                    gutterBottom 
                    sx={{ fontWeight: 'medium', mb: 2 }}
                  >
                    Download Your Resume
                  </Typography>
                  
                  <Typography variant="body1" color="text.secondary" paragraph>
                    Get your professionally formatted resume ready to send to employers
                  </Typography>
                  
                  <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                    Download and start applying
                  </Typography>
                </CardContent>
              </StepCard>
            </Grid>
          </Grid>

     
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Link to ={'/form'}>
            <StartButton variant="contained" size="large">
              Let's Start
            </StartButton>
            </Link>
          </Box>
        </Container>
      </HeroSection>
    </div>
  );
}

export default ResumeGeneratorPage;