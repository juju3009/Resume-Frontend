import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import Steps from './Steps'
import Preview from './Preview'


function Form() {
  const[resumeData,setResumeData]=useState({
            personalDetails:{
              fullName:'',
              jobTitle:'',
              location:'',
              email:'',
              phoneNumber:'',
              github:'',
              linkedIn:'',
              portfolio:""
            },
            educationDetails:{
              course:'',
              college:'',
              university:'',
              passout:''
            },
            workExperience:{
              jobTitle:'',
              company:'',
              location:'',
              duration:''
            },
            skills:[],
            summary:''
  })
  
  const [isFinished,setIsFinished]=useState(false)
  //state for storing id of created resume
  const[resumeId,setResumeId]=useState("")
  return (
    <div>
      {
         isFinished?
       <Stack direction="row" spacing={2}
        sx={{justifyContent:"space-between",alignItems:"center"}}>
         
          
           
            <Box>
          <Preview resumeData={resumeData} setResumeData={setResumeData} resumeId={resumeId} setResumeId={setResumeId}/>
          </Box>
           </Stack>
            :<div>

             
       <Stack direction="row" spacing={2}
        sx={{justifyContent:"space-between",alignItems:"center"}}>
          <Box>
          <Steps 
  resumeData={resumeData} 
  setResumeData={setResumeData} 
  setIsFinished={setIsFinished}
/>

        </Box>
        <Box>
          <Preview resumeData={resumeData} setResumeData={setResumeData}/>
          </Box>
        </Stack>
         </div>
          
          }
        
        
     
    </div>
  )
}

export default Form