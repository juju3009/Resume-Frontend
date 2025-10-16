import React, { useEffect } from 'react'
import { FaEdit } from "react-icons/fa";
import Tooltip from '@mui/material/Tooltip';
import { Button, Stack } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { getAResumeHistoryAPI, updateResumeAPI } from '../services/allAPIs';
import { useState } from 'react';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 700,
  maxHeight:'80vh',
  overflowY:'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
 
};

function Edit({resumeId,resumeData,setResumeData}) {
  console.log(resumeId,resumeData);
    
  
  const[resumeHistory,setResumeHistory]=useState({})
  //const {personalDetails,educationDetails,workExperience,skills,summary}=resumeData
  const[userSkills,setUserSkills]=useState({})
  console.log(userSkills);
  
  const suggestions =['React','Angular','Node','Express','MongoDB']
  const [open, setOpen] = React.useState(false);
const handleOpen = () => {
  setResumeHistory(resumeData);  // sync before showing
  setOpen(true);
};

  const handleClose = () => setOpen(false);

   const getAResume =async(resumeId)=>{
    const response=await getAResumeHistoryAPI(resumeId)
     console.log(response);
    setResumeHistory(response?.data)
    
  }

  const addSkill=(skill)=>{
    console.log(skill);
   // console.log(userSkills);
    
    if(resumeHistory.skills.includes(skill)){
      alert("skills already Added...");
    }
    else{
      //add new skills
         setResumeHistory({...resumeHistory,skills:[...resumeHistory.skills,skill]})
    }
  }

  //remove skill
 const removeSkill=(deleteSkill)=>{
 setResumeHistory({...resumeHistory,skills:resumeHistory.skills.filter((item)=>item!=deleteSkill)})
 }
const updateResume = async()=>{
  try{
    const result = await updateResumeAPI(resumeId,resumeHistory)
    console.log(result);
    setResumeData(result?.data)
    handleClose()
    
  }catch(error){
    console.log(error);
    
  }
}

 useEffect(() => {
   getAResume(resumeId);
 }, [resumeId]);


  return (
    <div>
        <Tooltip title="Edit Here" placement="top">
          <Button onClick={handleOpen}>
            <FaEdit className='fs-3 clr'/>
            </Button>
            </Tooltip>

             <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h4" component="h2" sx={{textAlign:'center'}} className='clr'>
         Update your Resume
          </Typography><br /><br />

                 <div >
          <h5 style={{marginLeft:'50px'}}>Personal Details</h5><br />
          <Box
      component="form"
      sx={{  '& .MuiTextField-root': { m: 1, width: '55ch' }}}
      noValidate
      autoComplete="off"
     
    >
      
      <div>
       <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,fullName :e.target.value
        }})}
          id="filled-required"
          label="Full Name"
          variant="outlined"
          type='text'
           value={resumeHistory?.personalDetails?.fullName}
        /></div>
       
       <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,jobTitle :e.target.value
        }})}
          id="filled-required"
          label="Job Title"
          variant="outlined"
          type='text'
          value={resumeHistory?.personalDetails?.jobTitle}
        /></div>

        <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,location :e.target.value
        }})}
          id="filled-required"
          label="Location"
          variant="outlined"
          type='text'
          value={resumeHistory?.personalDetails?.location}
        /></div>
       
      </div>
    </Box>
        </div>
<br />
               <div > 
          <h5 style={{marginLeft:'50px'}}>Contact Details</h5><br />
           <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
      
      <div>
        <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,email :e.target.value
        }})}
          id="filled-required"
          label="Email"
          variant="outlined"
          type='email'
          value={resumeHistory?.personalDetails?.email}
        /></div>
       
       <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,phoneNumber :e.target.value
        }})}
          id="filled-required"
          label="Phone Number"
          defaultValue="Phone "
             variant="outlined"
          type='number'
            value={resumeHistory?.personalDetails?.phoneNumber}
        /></div>

         <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,github :e.target.value
        }})}
          id="filled-required"
          label="Github Profile Link"
          variant="outlined"
          type='text'
           value={resumeHistory?.personalDetails?.github}
        /></div>
       
       <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,linkedIn :e.target.value
        }})}
          id="filled-required"
          label="LinkedIn Profile Link"
          variant="outlined"
          type='text'
             value={resumeHistory?.personalDetails?.linkedIn}
        /></div>

        <div>
        <TextField  onChange={e=> setResumeHistory({...resumeHistory,personalDetails:{
          ...resumeHistory.personalDetails,portfolio :e.target.value
        }})}
          id="filled-required"
          label="Portfolio Link"
          variant="outlined"
          type='text'
            value={resumeHistory?.personalDetails?.portfolio}
        /></div>
       
       
      </div>
    </Box>
        </div><br />

               <div >
          <h5 style={{marginLeft:'50px'}}>Education Details</h5><br />
          <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
          <div >
        <TextField onChange={e=> setResumeHistory({...resumeHistory,educationDetails:{
          ...resumeHistory.educationDetails,course :e.target.value
        }})}
          id="filled-required"
          label="Course Name"
          variant="outlined"
          type='text'
           value={resumeHistory?.educationDetails?.course}
        /></div>

         <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,educationDetails:{
          ...resumeHistory.educationDetails,college :e.target.value
        }})}
          id="filled-required"
          label="College Name"
          variant="outlined"
          type='text'
          value={resumeHistory?.educationDetails?.college}
        /></div>

         <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,educationDetails:{
          ...resumeHistory.educationDetails,university :e.target.value
        }})}
          id="filled-required"
          label="University"
          variant="outlined"
          type='text'
          value={resumeHistory?.educationDetails?.university}
        /></div>

         <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,educationDetails:{
          ...resumeHistory.educationDetails,passout :e.target.value
        }})}
          id="filled-required"
          label="Year of Passout"
          variant="outlined"
          type='text'
          value={resumeHistory?.educationDetails?.passout}
        /></div>
        </Box>
        </div><br />

           <div >
          <h5 style={{marginLeft:'50px'}}>Professional Details</h5><br />
             <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
           <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,workExperience:{
          ...resumeHistory.workExperience,jobTitle :e.target.value
        }})}
          id="filled-required"
          label="Job or Internship"
          variant="outlined"
          type='text'
          value={resumeHistory?.workExperience?.jobTitle
}
        /></div>

         <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,workExperience:{
          ...resumeHistory.workExperience,company :e.target.value
        }})}
          id="filled-required"
          label="Company Name"
          variant="outlined"
          type='text'
          value={resumeHistory?.workExperience?.company}
        /></div>

         <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,workExperience:{
          ...resumeHistory.workExperience,location :e.target.value
        }})}
          id="filled-required"
          label="Location"
          variant="outlined"
          type='text'
          value={resumeHistory?.workExperience?.location}
        /></div>

         <div>
        <TextField onChange={e=> setResumeHistory({...resumeHistory,workExperience:{
          ...resumeHistory.workExperience,duration :e.target.value
        }})}
          id="filled-required"
          label="Duration"
          variant="outlined"
          type='text'
          value={resumeHistory?.workExperience?.duration}
        /></div>
        </Box>
        </div><br />

           <div >
          <h5 style={{marginLeft:'50px'}}>Skills </h5><br />
            <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
           <div>
        <TextField onChange={e=> setUserSkills(e.target.value)}
          id="filled-required"
          label="skills"
          variant="outlined"
          type='text'
          
        /></div><br />
        <Button onClick={()=>addSkill(userSkills)} variant="contained" sx={{m:2, backgroundColor: "#233981ff" }}>ADD</Button><br /> <br />
        
   <p style={{paddingLeft:'10px'}}>Suggestions:</p>
        {
            suggestions.length>0?
            suggestions.map((item,index)=>( <Button onClick={()=>addSkill(item)} variant="contained" sx={{ backgroundColor: 'white' ,color:"#233981ff",margin:"10px"}}key={index}>{item}</Button>))
            :"Empty Array"
           }
        </Box>
        </div><br />
       
       
       
       <Stack>
         <Typography variant='h5'>Added Skills{
                  resumeHistory?.skills?.length>0?
                  resumeHistory?.skills.map((item,index)=>(<Button  variant="contained" sx={{ backgroundColor: 'white' ,color:"#233981ff",margin:"10px"}}key={index}>
                     {item}
                      <Button onClick={()=>removeSkill(item)}>X</Button>
                     </Button>))
                  :""
                  }
                  </Typography>
        
        </Stack>
        
<Stack>
  <Typography variant='h5'>Added Skills{
    resumeHistory?.skills?.length > 0 ?
    resumeHistory?.skills.map((item,index)=>(
      <Button key={index} varient='outlined' className='mb-3'>{item}</Button>
    ))
    :""
}
</Typography>
</Stack>
              <div >
          <h5 style={{marginLeft:'50px'}}>Review & Submit</h5><br />
      <Box
      component="form"
      sx={{ '& .MuiTextField-root': { ml: 3, width: '55ch' } }}
      noValidate
      autoComplete="off"
    >
      <div style={{width:'200px'}}>
    <TextField onChange={e=> setResumeHistory({...resumeHistory,summary:{
          summary:e.target.value
        }})}
          id="filled-multiline-static"
          label="Professional Summary"
          multiline
          rows={6}
         
          defaultValue="Software Engineering graduate specializing in MERN stack development. Skilled in building responsive, scalable web applications with strong front-end and back-end expertise."
          variant="filled"
           value={resumeHistory?.summary}
       />
      </div>
    <Box sx={{display:'flex',justifyContent:'center',mt:4}}>
      <Button variant='contained' sx={{backgroundColor:'blue'}}
      onClick={updateResume}>
        Update
      </Button>

    </Box>
   
    </Box>
        </div>
        </Box>

        
      </Modal>

    </div>
  )
}

export default Edit