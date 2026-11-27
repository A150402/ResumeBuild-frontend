import { Container, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { deleteCvAPI, displayDownloadAPI } from '../services/apiServices';
import Divider from '@mui/material/Divider';
import Modal from '@mui/material/Modal';


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


export default function Download() {

    const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

 const [downloadData, setDownloadData] = useState([])
 console.log(downloadData);
 
 
 


  const getDownloads=async()=>{
    try{
        const response=await displayDownloadAPI()
        console.log(response.data);
        setDownloadData(response.data)
        
      }catch(err){
        console.log(err);
        
      }

  }



   const deleteCv=async(id)=>{
      try{
        const response=await deleteCvAPI(id)
        console.log(response);
        if(response.status===200){
          alert("Deleted Succesfully")
          getDownloads()
  
        }
        
      }catch(err){
        console.log(err);
        
      }
  
    }

 
  useEffect(() => {
        getDownloads()}, [])


  return (
    <div>
      <Container>
         <Typography variant='h3' sx={{mt:'10px'}} >
        All Downloaded Resume Details
        <Stack spacing={2} direction="row">
       <Button variant="contained" sx={{backgroundColor:'brown',left:'1000px',bottom:'40px'}}>
          <div>
      <Button onClick={handleOpen}>View in Chart</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </Box>
      </Modal>
    </div>
       </Button>
       </Stack>
      </Typography>
      <Typography variant='p'>
       Total Downloaded resumes from our site is {downloadData.length}
      </Typography>

       <div>
       <Stack direction="row" spacing={2} sx={{mt:'10px',mb:'20px'}}>
         <Box
      sx={{
          display: 'flex',
    flexWrap: 'wrap',
    gap: 2,
    justifyContent: 'center'
      }}
    >
      
      {
       downloadData.length>0?
       downloadData.map(item=>(
        <div>
          <p>Date:{item?.formatedDate}</p>
         <Paper  elevation={3} sx={{ width: '500px',
    height: 'auto',
    p: 3,
    boxSizing: 'border-box'}}>
          <Typography variant="h4" sx={{fontWeight:'bold',fontFamily: 'Georgia, serif'}}>
       Name:{item.name}
      </Typography><br/>
  
  <Typography variant="h5" sx={{fontWeight:'bold'}}>
Personal Details
</Typography>
          
      <Stack spacing={1} sx={{ mt: 1 }}>
        <Typography variant="body1">
          JobTitle:{item.jobTitle}
        </Typography>
        <Typography variant="body1">
          PhoneNumber:{item.contactNumber}
        </Typography>

        <Typography variant="body1">
         Email:{item.email}
        </Typography>

        <Typography variant="body1">
          Linkedin:{item.linkedIn}
        </Typography>

        <Typography variant="body1">
          Github:{item.gitHub}
        </Typography>

        <Typography variant="body1">
          Location:{item.location}
        </Typography>
      </Stack>


      <Divider sx={{my:2}}/>

    <Typography variant="h5" sx={{fontWeight:'bold',fontFamily: 'Georgia, serif'}} >
      Professional Summary
    </Typography>
    <Typography sx={{mt:2,textAlign:'justify',fontFamily: 'Georgia, serif'}}>
      {item.summary}
    </Typography>

      <Divider sx={{my:2}} />


   <Typography sx={{fontWeight:'bold'}}>
Technical Skills
</Typography>
<Typography>
  {item.skills.map(item=>
    <Button>{item}</Button>
  )}
</Typography>


    <Divider sx={{my:2}} />


    <Typography variant="h5" sx={{fontWeight:'bold',fontFamily: 'Georgia, serif'}} >
      Education
      </Typography>
       
         <Typography variant="body1">
          Degree:{item.degree}
        </Typography>
         <Typography variant="body1">
           College:{item.college}
        </Typography>
         <Typography variant="body1" sx={{mb:5}}>
          Year:{item.year}
        </Typography>

   <Button onClick={()=>deleteCv(item.id)} sx={{backgroundColor:'red',color:'white'}}>Delete</Button>

  </Paper>
  </div>

       )):
       " No downloades"
      }
     
    </Box>
    </Stack>
  
    </div>

      </Container>
    
    </div>
  )
    
}