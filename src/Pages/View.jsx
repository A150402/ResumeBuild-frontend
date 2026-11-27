import React, { useEffect } from 'react'
import { Box, Typography, Stack, Divider } from '@mui/material';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import SimCardDownloadIcon from '@mui/icons-material/SimCardDownload';
import EditDocumentIcon from '@mui/icons-material/EditDocument'
import HomeWorkIcon from '@mui/icons-material/HomeWork'
import Edit from '../Components/Edit';
import { downloadResumeAPI, uploadToCloudinary, viewResumeAPI } from '../services/apiServices';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';



export default function View() {

// const params=useParams()
// console.log(params);//{id:5}
const [resumeDetails,setResumeDetails]=useState({})
console.log(resumeDetails);

const {id}=useParams()
console.log(id);//5


const getAResume=async(id)=>{
  try{
    const response=await viewResumeAPI(id)
    console.log(response);
    setResumeDetails(response.data)
    console.log(resumeDetails);
    
    
  }catch(err){
    console.log(err);
    
  }
}

 const downloadPDF=async()=>{
    const canvas=await html2canvas(document.getElementById('pdf'),{scale:3})
    console.log(canvas);
    // canvas to imageURL
    const imageURL=canvas.toDataURL("image/png")
    console.log(imageURL);
    // creating pdf formate
    const pdf =new jsPDF("p","mm","a4")

    //define width and height
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth)/canvas.width;

    //add image to pdf
    pdf.addImage(imageURL,'PNG',0,0,pdfWidth,pdfHeight);

    //save the pdf
    pdf.save('resume.pdf')

    const timeZone =new Date()
    console.log(timeZone);
    const formatedDate =`${timeZone.toLocaleDateString()},${timeZone.toLocaleTimeString()}`
    console.log(formatedDate);
    
    try{
      const response=await uploadToCloudinary(imageURL)
      console.log(response);
      const result=await downloadResumeAPI({...resumeDetails,
        id:Date.now(),
        resumeId:resumeDetails.id,
        formatedDate,
        imageURL:response.secure_url
      })
      console.log(result);
  
    }
    catch(err){
      console.log(err);
      
    }

}

useEffect(()=>{
getAResume(id)},[id])


  return (
    <div>
      <Stack direction="row" spacing={3}sx={{my: 4,display: 'flex',justifyContent: 'center',alignItems: 'center'}}
>
<Button onClick={downloadPDF} sx={{ color: 'brown',fontFamily: 'Georgia, serif'}}>
    <SimCardDownloadIcon sx={{ fontSize: 42, mr: 1 }} />
    Download CV
  </Button>
  

     <Box sx={{ display: 'flex', alignItems: 'center', color: 'brown' }}>
          <EditDocumentIcon sx={{ fontSize: 40, mr: 1 }} />
          <Edit
            resumeDetails={resumeDetails}
            setResumeDetails={setResumeDetails}
          />
        </Box>

   <Link to={'/'}><Button  sx={{ color: 'brown', fontFamily: 'Georgia, serif' }}>
    <HomeWorkIcon sx={{ fontSize: 40, mr: 1 }} />
    HOME
  </Button>
  </Link>

</Stack>
      <Box id="pdf"sx={{mt:4,fontFamily: 'Georgia, serif'}}>
      <Typography variant="h4" sx={{fontWeight:'bold',fontFamily: 'Georgia, serif'}}>
       Name:{resumeDetails.name}
      </Typography>
      <Stack spacing={1} sx={{ mt: 1 }}>
        <Typography variant="body1">
          JobTitle:{resumeDetails.jobTitle}
        </Typography>
        <Typography variant="body1">
          PhoneNumber:{resumeDetails.contactNumber}
        </Typography>

        <Typography variant="body1">
         Email:{resumeDetails.email}
        </Typography>

        <Typography variant="body1">
          Linkedin:{resumeDetails.linkedIn}
        </Typography>

        <Typography variant="body1">
          Github:{resumeDetails.gitHub}
        </Typography>

        <Typography variant="body1">
          Location:{resumeDetails.location}
        </Typography>
      </Stack>


      <Divider sx={{my:2}}/>

    <Typography variant="h5" sx={{fontWeight:'bold',fontFamily: 'Georgia, serif'}} >
      Professional Summary
    </Typography>
    <Typography sx={{mt:2,textAlign:'justify',fontFamily: 'Georgia, serif'}}>
      {resumeDetails.summary}
    </Typography>

      <Divider sx={{my:2}} />


    <Typography variant="h5" sx={{fontWeight:'bold',fontFamily: 'Georgia, serif'}} >
       Technical Skills
      </Typography>
      {resumeDetails?.skills?.map((item) => (
  <Button variant="text" key={item}>
    {item}
  </Button>
))}


    <Divider sx={{my:2}} />


    <Typography variant="h5" sx={{fontWeight:'bold',fontFamily: 'Georgia, serif'}} >
      Education
      </Typography>
       <Stack spacing={1} sx={{ mt: 1 }}>
         <Typography variant="body1">
          Degree:{resumeDetails.degree}
        </Typography>
         <Typography variant="body1">
           College:{resumeDetails.college}
        </Typography>
         <Typography variant="body1" sx={{mb:5}}>
          Year:{resumeDetails.year}
        </Typography>
       </Stack>
      </Box>
      

    </div>
  )
}
