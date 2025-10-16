import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Button, colors, Divider, Typography } from '@mui/material';
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { CgWebsite } from "react-icons/cg";
import { FaDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';
import Edit from './Edit';
import { FaPhoneAlt } from "react-icons/fa";
import { MdMarkEmailRead } from "react-icons/md";
import { FaLocationPinLock } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { addHistoryAPI } from '../services/allAPIs';

function Preview({resumeData,setResumeData,resumeId,setResumeId}) {
    //console.log(resumeData);
    const {personalDetails,educationDetails,workExperience,skills,summary}=resumeData

    //pdf download
    const handleDownload=async()=>{
      //1 get an element for taking screenshot
      const input=document.getElementById("result")
      console.log(input);
      //2 convert as canvas
      const canvas =await html2canvas(input,{scale:2})//it return promiise=>that why here we use async
      //3 convert canvas into imageURL
      const imgUrl = canvas.toDataURL('image/png') 
      console.log(imgUrl);
      //4 generate PDF
      const pdf=new jsPDF('p','mm','a4')//p=portrate,mm-milimeter,a4paeper
      const pdfWidth=pdf.internal.pageSize.getWidth() 
      const pdfHeight=(canvas.height*pdfWidth)/canvas.width//canvas height based cheythh pdfheight
      //* image to pdf 
      pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfHeight)//0,0 is x and y
      //* download pdf
       pdf.save('resume.pdf')
       //get current data and time
       const Current=new Date()
      console.log(Current);
      const formatDateTime = `${Current.toLocaleDateString()}, ${Current.toLocaleTimeString()}`;
      console.log(formatDateTime);
    
      
       try{
    const response= await addHistoryAPI({...resumeData,formatDateTime,imgUrl})
    console.log(response);
    setResumeId(response?.data?.id)
    console.log(resumeId);
    
    
    }
    catch(err){
      console.log("Error"+err);
      

    }
    }
    
  return (
    <div style={{overflowX:'hidden'}}>
      <Box sx={{display:'flex',justifyContent:'flex-end',marginTop:'40px',marginRight:'40px'}}>
        <Tooltip title="Download Here" placement="top"><Button onClick={handleDownload}><FaDownload className='fs-3 clr' /></Button></Tooltip>
        <Edit resumeId={resumeId} resumeData={resumeData} setResumeData={setResumeData}/>
        <Link to={'/history'}>
        <Tooltip title="History" placement="top"><Button><FaHistory className='fs-3 clr'/></Button></Tooltip>
     
        </Link>
      </Box>
     <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 600,
          height: 830, 
          marginRight:'50px',
          margin:'10px'
        },
      }}
    >
      <Paper id="result" elevation={10}>
       {/* <h4 style={{textAlign:'center',marginTop:'20px'}}>Name</h4> */}
       <Typography variant='h5' align='center'marginTop='20px' color='#233981ff'>{personalDetails.fullName!==''? personalDetails.fullName : "Full Name"}</Typography>
       <Typography variant='h6' align='center' margin='10px' color='black'>{personalDetails.jobTitle!==''? personalDetails.jobTitle : "Job Title"}</Typography>
       <Typography variant='p' align='center' color='black'  display={'flex'} justifyContent={'space-evenly'}>{personalDetails.phoneNumber!==''?
       <span> <FaPhoneAlt /> { personalDetails.phoneNumber}</span> : <FaPhoneAlt />}
         | {personalDetails.email!==''?
       <span> <MdMarkEmailRead /> { personalDetails.email}</span> : <MdMarkEmailRead />}|{personalDetails.location!==''?
       <span> <FaLocationDot /> { personalDetails.location}</span> : <FaLocationPinLock />} </Typography>
       <Typography variant='p' align='center' margin='10px' color='blue' display={'flex'} justifyContent={'space-evenly'}><Link href={'#'} target='_black'>{personalDetails.github!==''?
       <span > <FaGithub /> { personalDetails.github}</span> : <span style={{color:'black'}}><FaGithub /></span>} </Link>
       <Link href={'#'} target='_black'>{personalDetails.linkedIn!==''?
       <span >  <FaLinkedin /> { personalDetails.linkedIn}</span> : <span style={{color:'black'}}> <FaLinkedin /></span>}
       </Link>
       <Link href={'#'} target='_black'>{personalDetails.portfolio!==''?
       <span >  <CgWebsite /> { personalDetails.portfolio}</span> : <span style={{color:'black'}}> <CgWebsite /></span>}
        </Link></Typography>

       <Typography variant='h5' marginTop='30px' style={{textAlign:'center'}} color='#233981ff'><Divider>Summary</Divider></Typography>
       <Typography variant='p' margin='30px' display={'flex'} textAlign={'justify'} >{summary!==''? summary : "Software Engineering graduate specializing in MERN stack development. Skilled in building responsive, scalable web applications with strong front-end and back-end expertise."}</Typography>
       
       <Typography variant='h5'  marginTop='40px' style={{textAlign:'center'}} color='#233981ff'><Divider>
        Education</Divider></Typography>
       <Typography variant='h6' align='center' margin='10px' color='black'>{educationDetails.course!==''? educationDetails.course : "Course"}</Typography>
       <Typography variant='p' align='center' margin='10px' color='black'  display={'flex'} justifyContent={'space-evenly'}>{educationDetails.college!==''? educationDetails.college : "College"} |  {educationDetails.university!==''? educationDetails.university : "university"} | {educationDetails.passout!==''? educationDetails.passout : "Year"} </Typography>

       <Typography variant='h5'  marginTop='30px' style={{textAlign:'center'}} color='#233981ff'><Divider>Professional Experience</Divider></Typography>
              <Typography variant='h6' align='center' margin='10px' color='black'>Title</Typography>
       <Typography variant='p' align='center' margin='10px' color='black'  display={'flex'} justifyContent={'space-evenly'}>{workExperience.company!==''? workExperience.company : "Company"}  | {workExperience.location!==''? workExperience.location : "Location"}   | {workExperience.duration!==''? workExperience.duration : "Duration"}   </Typography>

   <Typography variant='h5'  marginTop='30px' style={{textAlign:'center'}} color='#233981ff'><Divider>Skills</Divider></Typography>
       <Typography variant='h6' display={'flex'} justifyContent={'space-evenly'} alignContent={'center'} flexWrap={'wrap'} >

       <div className="row">
        {skills.length>0? skills.map(item=>(
          <div className="col"><Button variant="contained" sx={{ backgroundColor: 'white' ,color:'black',margin:"10px"}}>{item}</Button></div>
          
        )):"Not Yet Addeded"}</div> 
       
               
               </Typography>
       </Paper>
    </Box>
    </div>
  )
}

export default Preview