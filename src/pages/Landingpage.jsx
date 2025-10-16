import React from 'react'
import './Landingpage.css'
import { Box, Button,  Stack } from '@mui/material'
import { Link } from 'react-router-dom'
function Landingpage() {
  return (
    <div>
      <section id='bg1'className='pt-5'>
        
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    padding:'30px',
    border:'1px solid',
     borderRadius:'30px',
     marginX:'350px',
     backgroundColor:'#bdbdbd71'
  }}
>
  <Box>
  <h3>Designed to get hired.</h3>
  <p>Your skills,your story,your next job- all in one.</p>
<Link to={'./resume'}>
        <Button variant="contained">MAKE YOUR RESUME</Button></Link>

</Box>
</Stack>

      </section>
      <section>
     <h2 className='text-center my-4'>Tools</h2>     
<Stack
  direction="row"
  spacing={3}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>

  <Box>
<h3>Resume</h3>
<p>Create unlimited new resumes and easily edit them afterwards.</p>
<h3>Cover Letters</h3>
<p>Easily write professional cover letters.</p>
<h3>Jobs</h3>
<p>Automatically receive new and relevant job postings.</p>
<h3>Applications</h3>
<p>Effortlessly manage and track your job apllications in an organized manner.</p>
  </Box>
  <Box>
  <img src="https://res.cloudinary.com/highereducation/images/f_auto,q_auto/v1664371057/learnhowtobecome.org/04-Resume-Guide-1203940958_3962dd640/04-Resume-Guide-1203940958_3962dd640.jpg?_i=AA" height={'500px'} width={'700px'} alt="" />
  </Box>
</Stack>
      </section >
      <section id="bg2">

      </section>
      <section>
        <h2 className='text-center my-4'>Testimony</h2>
        <Stack
  direction="row"
  spacing={3}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}

>
  <Box>
<h4>Trusted by professionals worldwide.</h4>

<p>At LiveCareer, we don't just help you create résumés - we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.
</p>
<p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster. Based on a survey of 258 users.
</p>
<p>Join thousands of job-seekers who've fast-tracked their careers with a résumé that truly stands out</p>
  </Box>
  <Box>
    
<Stack
  direction="row"
  spacing={3}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}
>
  <img src="https://t4.ftcdn.net/jpg/03/83/25/83/360_F_383258331_D8imaEMl8Q3lf7EKU2Pi78Cn0R7KkW9o.jpg" width={'100px'} height={'100px'} alt="" />
<img src="https://t3.ftcdn.net/jpg/02/43/12/34/360_F_243123463_zTooub557xEWABDLk0jJklDyLSGl2jrr.jpg" width={'100px'} height={'100px'} alt="" />
<img src="https://t3.ftcdn.net/jpg/02/99/04/20/360_F_299042079_vGBD7wIlSeNl7vOevWHiL93G4koMM967.jpg" width={'100px'} height={'100px'} alt="" />
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStX_80nNHMbjfqg_RLFVvmfb4s7t4K7RH5tw&s" width={'100px'} height={'100px'} alt="" />

</Stack>
<Stack
  direction="row"
  spacing={3}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
    padding:'20px'
  }}
>
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqcVXIgWCvTbb55lDj91N_g2rd0F3rma21CA&s" width={'100px'} height={'100px'} alt="" />
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" width={'100px'} height={'100px'} alt="" />
<img src="https://t4.ftcdn.net/jpg/03/03/11/75/360_F_303117590_NNmo6BS2fOBEmDp8uKs2maYmt03t8fSL.jpg" width={'100px'} height={'100px'} alt="" />
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXg9k5fHy--R9x2Q8cuvxeQ8TriABt_HJGUQ&s" width={'100px'} height={'100px'} alt="" />

</Stack>
<Stack
  direction="row"
  spacing={3}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}
>
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6JaY-qfyGcLOuOWeZc8h6a7Govbh8R7yTBA&s" width={'100px'} height={'100px'} alt="" />
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQICSVq9-BAcWmscgA5pQyPPxdeJGu6p6w-0Q&s" width={'100px'} height={'100px'} alt="" />
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaYwJw0XtuSwlvs2AJa04UDxsp6eRl-tv0WQ&s" width={'100px'} height={'100px'} alt="" />
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQninzrUW3_CR9AjiFip05FsSp24Zp1ENqy7w&s" width={'100px'} height={'100px'} alt="" />

</Stack>

  </Box>
</Stack>
      </section>
    </div>
  )
}

export default Landingpage
