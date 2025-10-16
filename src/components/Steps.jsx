import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { Stack } from '@mui/material';
import { addResumeAPI } from '../services/allAPIs'
import Swal from 'sweetalert2'


const steps = ['Basic Information', 'Contact Details', 'Education details','Work Experience','Skills','Review & Submit']; 


function Steps({ resumeData, setResumeData,setIsFinished }) {
  console.log(resumeData);
 


  //console.log(props);
  //props={
         //resumeData:[]
         //setResumeData:[]
  //}
  //props => destructure => {resumeData,setResumeData}
  //Destructure resumeData
  const {personalDetails,educationDetails,workExperience,skills,summary}=resumeData
 
  //to hold data from the inputbox
  const [userSkills,setUserSkills]=useState("")
  //consol.log(userSkills);
 
  const addSkill=(skill)=>{
    //console.log(skill);
   // console.log(userSkills);
    
    if(resumeData.skills.includes(skill)){
      alert("skills already Added...");
    }
    else{
      //add new skills
         setResumeData(data=>({...data,skills:[...data.skills,skill]}))
    }
  }
  
  const suggestions =['React','Angular','Node','Express','MongoDB']

   const [activeStep,setActiveStep]=React.useState(0)

  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderStepContent=(step)=>{
    switch(step){
      case 0:return(
        <div >
          <h3 style={{marginLeft:'50px'}}>Personal Details</h3><br />
          <Box
      component="form"
      sx={{  '& .MuiTextField-root': { m: 1, width: '55ch' }}}
      noValidate
      autoComplete="off"
     
    >
      
      <div>
       <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,fullName:e.target.value}})}
          id="filled-required"
          label="Full Name"
          variant="outlined"
          type='text'
        /></div>
       
       <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,jobTitle:e.target.value}})}
          id="filled-required"
          label="Job Title"
          variant="outlined"
          type='text'
        /></div>

        <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,location:e.target.value}})}
          id="filled-required"
          label="Location"
          variant="outlined"
          type='text'
        /></div>
       
      </div>
    </Box>
        </div>
      )
      case 1:return(
        <div > 
          <h3 style={{marginLeft:'50px'}}>Contact Details</h3><br />
           <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
      
      <div>
        <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,email:e.target.value}})}
          id="filled-required"
          label="Email"
          variant="outlined"
          type='email'
        /></div>
       
       <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,phoneNumber:e.target.value}})}
          id="filled-required"
          label="Phone Number"
         
             variant="outlined"
          type='text'
        /></div>

         <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,github:e.target.value}})}
          id="filled-required"
          label="Github Profile Link"
          variant="outlined"
          type='text'
        /></div>
       
       <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,linkedIn:e.target.value}})}
          id="filled-required"
          label="LinkedIn Profile Link"
          variant="outlined"
          type='text'
        /></div>

        <div>
        <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,portfolio:e.target.value}})}
          id="filled-required"
          label="Portfolio Link"
          variant="outlined"
          type='text'
        /></div>
       
       
      </div>
    </Box>
        </div>
        
      ) 
       case 2:return(
        <div >
          <h3 style={{marginLeft:'50px'}}>Education Details</h3><br />
          <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
          <div >
           
        <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,course:e.target.value}})}
          id="filled-required"
          label="Course Name"
          variant="outlined"
          type='text'
          
        /></div>

         <div>
        <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,college:e.target.value}})}
          id="filled-required"
          label="College Name"
          variant="outlined"
          type='text'
        /></div>

         <div>
        <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,university:e.target.value}})}
          id="filled-required"
          label="University"
          variant="outlined"
          type='text'
        /></div>

         <div>
        <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,passout:e.target.value}})}
          id="filled-required"
          label="Year of Passout"
          variant="outlined"
          type='text'
        /></div>
        </Box>
        </div>
      ) 
       case 3:return(
        <div >
          <h3 style={{marginLeft:'50px'}}>Professional Details</h3><br />
             <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
           <div>
        <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,jobTitle:e.target.value}})}
          id="filled-required"
          label="Job or Internship"
          variant="outlined"
          type='text'
        /></div>

         <div>
        <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,company:e.target.value}})}
          id="filled-required"
          label="Company Name"
          variant="outlined"
          type='text'
        /></div>

         <div>
        <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,location:e.target.value}})}
          id="filled-required"
          label="Location"
          variant="outlined"
          type='text'
        /></div>

         <div>
        <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,duration:e.target.value}})}
          id="filled-required"
          label="Duration"
          variant="outlined"
          type='text'
        /></div>
        </Box>
        </div>
      ) 
       case 4:return(
        <div >
          <h3 style={{marginLeft:'50px'}}>Skills </h3><br />
            <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
           <div>
        <TextField onChange={e=>setUserSkills(e.target.value)}
          id="filled-required"
          label="skills"
          variant="outlined"
          type='text'
        /></div><br />
        <Button  onClick={()=>addSkill(userSkills)} variant="contained" sx={{m:2, backgroundColor: "#233981ff" }}>ADD</Button><br /> <br />
   <h5 style={{paddingLeft:'10px'}}>Suggestions:</h5>
   
   {
    suggestions.length>0?
    suggestions.map((item,index)=>( <Button onClick={()=>addSkill(item)} variant="contained" sx={{ backgroundColor: 'white' ,color:"#233981ff",margin:"10px"}}key={index}>{item}</Button>))
    :"Empty Array"
   }

       <Stack>
        <Typography variant='h5'>Added Skills{
          skills.length>0?
          skills.map((item,index)=>(<Button  variant="contained" sx={{ backgroundColor: 'white' ,color:"#233981ff",margin:"10px"}}key={index}>{item}</Button>))
          :""
          }
          </Typography>
       </Stack>
       
        </Box>
        </div>
      )
      case 5:return(
        <div >
          <h3 style={{marginLeft:'50px'}}>Review & Submit</h3><br />
      <Box
      component="form"
      sx={{ '& .MuiTextField-root': { ml: 3, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
      <div style={{width:'200px'}}>
    <TextField onChange={e=>setResumeData({...resumeData,summary:e.target.value})}
          id="filled-multiline-static"
          label="Professional Summary"
          multiline
          rows={6}
         
          defaultValue="Software Engineering graduate specializing in MERN stack development. Skilled in building responsive, scalable web applications with strong front-end and back-end expertise."
          variant="filled"
       />
      </div>
    
   
    </Box>
        </div>
      ) 
      default:return null
    }
  }

  const handleAddResume =async()=>{
   try{
           const response= await addResumeAPI(resumeData)
           console.log(response);
           Swal.fire({
  title: 'success!',
  text: 'Do you want to continue',
  icon: 'success',
  confirmButtonText: 'Cool'
})
   setIsFinished(true)        
   }
   catch(err){
    console.log("ERROR"+ err); ///error handling(try catch used for error handling)
    Swal.fire({
  title: 'Error!',
  text: 'Error Message' + err,
  icon: 'error',
  confirmButtonText: 'Back'
})
   }
  }
  return (
    <div>
      <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            // labelProps.optional = (
            //    <Typography variant="caption">Optional</Typography>
            // );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you're finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box>
            {renderStepContent(activeStep)}
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
           
              {activeStep === steps.length - 1 ? 
              <Button onClick={handleAddResume}>Finish
              </Button>
              :
              <Button onClick={handleNext}>Next
              </Button>
}
          </Box>
        </React.Fragment>
      )}
    </Box>
    </div>
  )
}

export default Steps