import React from 'react'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import Typography from '@mui/material/Typography';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
     
     <section style={{backgroundImage:"URL('https://images.ctfassets.net/pdf29us7flmy/4F3CvVGYzUEcbpRlXg8J2a/889f845ef0808a02b55df990cf184f68/GettyImages-502197407.jpg?w=720&q=100&fm=jpg')",width:"100%",height:"600px",backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundAttachment:"fixed"}}>
        
         <Box component="section" sx={{ p: 2, backgroundColor: "rgba(99, 79, 79, 0.5)" , color:'white' ,width:"350px",height:"150px",alignItems:"center",fontSize:"25px",fontWeight:"bold",display: "flex", flexDirection: "column",}}>
                 Designed To Get Hired.<br/>
                Your Skills,Your Story,<br/>
                Your Next Job-All In One.


               <Link to={'/resume'}> <Button  component="button" sx={{ p: .5, backgroundColor: "rgba(200, 13, 0.7)",width:"200px",fontSize:"15px", textAlign: "center",mt: 2}}>
                    Make Your Resume With AI
                </Button>
                </Link>
    </Box>
            
        
     </section>
    <Box
  component="section"
  sx={{
    width: "100%",
    height: "500px",
    backgroundColor: "white",
    textAlign:"center",
    padding:4
    
  }}>
 <Typography variant="h4" fontWeight="bold"   mb={4}>
    What's AI rBuilder?
  </Typography>
 <Box
    sx={{
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 4,
      width: "100%"
    }}
  >
    <Box sx={{ width: "40%" }}>
      <Typography
        sx={{
          fontSize: "20px",
          textAlign: "justify",
          marginLeft:"50px",
          marginTop:"20px",fontFamily:"-moz-initial"
          
        }}
      >

       AI rBuilder is an AI-powered platform that transforms the way people create websites and build their online presence. It uses Artificial Intelligence to make website development simpler, faster, and more efficient, even for users with limited coding knowledge.

 It reduces the time and effort required for traditional website development while providing a smooth and user-friendly experience.

AI rBuilder aims to make web development accessible to everyone, from beginners and students to professionals and businesses. By combining creativity, technology, and artificial intelligence, it helps turn ideas into professional digital experiences.
      </Typography>
      </Box>

    
     <Box sx={{ width: "40%",marginRight:"50px",marginTop:"20px" }}>
      <Box component="img" src='https://img.magnific.com/free-photo/startup-hr-worker-identifying-right-candidates-job-opening-reviewing-resume_482257-125564.jpg?semt=ais_hybrid&w=740&q=80' sx={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
          borderRadius: 2
        }} >

      </Box>
  </Box>

</Box>
</Box>


     <section style={{backgroundImage:"URL('https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/https://images.ctfassets.net/wp1lcwdav1p1/6XPxu5efncC2LbhskJyJP3/b3fbf8ceda1fe2ca9a0106852435e621/GettyImages-1171809453.jpg?w=1500&h=680&q=60&fit=fill&f=faces&fm=jpg&fl=progressive&auto=format%2Ccompress&dpr=1&w=1000')",width:"100%",height:"600px",backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",display: "flex",
    justifyContent: "center",
    alignItems: "center"}}>

     </section>


         <Box
  component="section"
  sx={{
    width: "100%",
    height: "500px",
    backgroundColor: "white",
    textAlign:"center",
    padding:4
    
  }}>
 <Typography variant="h4" fontWeight="bold"   mb={4}>
    Testimony
  </Typography>
 <Box
    sx={{
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 4,
      width: "100%"
    }}
  >
    <Box sx={{ width: "40%" }}>
      <Typography
        sx={{
          fontSize: "20px",
          textAlign: "justify",
          marginLeft:"50px",
          marginTop:"20px",fontFamily:"-moz-initial"
          
        }}
      >

      AI rBuilder has received positive feedback for making website development easier, faster, and more accessible. Users appreciate its simple interface, AI-powered features, and ability to transform creative ideas into professional website designs. Whether beginners, students, or experienced developers, AI rBuilder provides a convenient way to create modern and responsive websites while saving time and effort. Its user-friendly approach makes website building a smoother and more enjoyable experience.
      </Typography>
      </Box>

    
     <Grid container spacing={2} sx={{width:'40%'}}>
      <Grid item xs={4}>
    <Box component='image'src="https://img.magnific.com/free-photo/lifestyle-beauty-fashion-people-emotions-concept-young-asian-female-office-manager-ceo-with-pleased-expression-standing-white-background-smiling-with-arms-crossed-chest_1258-59329.jpg" sx={{width:'100%',height:115}}/>
  </Grid>

  </Grid>
       {/* <Grid container spacing={1.5}>
         {[
      "https://img.magnific.com/free-photo/lifestyle-beauty-fashion-people-emotions-concept-young-asian-female-office-manager-ceo-with-pleased-expression-standing-white-background-smiling-with-arms-crossed-chest_1258-59329.jpg",
      "https://www.shutterstock.com/shutterstock/photos/1865153395/display_1500/stock-photo-portrait-of-young-smiling-woman-looking-at-camera-with-crossed-arms-happy-girl-standing-in-1865153395.jpg",
      "https://thumbs.dreamstime.com/b/portrait-young-african-american-business-woman-black-peop-people-51712597.jpg",
      "https://media.istockphoto.com/id/1919265357/photo/close-up-portrait-of-confident-businessman-standing-in-office.jpg?s=612x612&w=0&k=20&c=ZXRPTG9VMfYM3XDo1UL9DEpfO8iuGVSsyh8dptfKQsQ=",
      "https://media.istockphoto.com/id/2218333101/photo/confident-mature-man-smiling-in-professional-attire-with-a-calm-background.jpg?s=612x612&w=0&k=20&c=USO4FSo7wO-ETzZD7hCt0DDRuf36l9EjPzrET3geMxk=",
      "https://img.magnific.com/free-photo/amazing-adorable-girl-african-american-origin-having-dreamy-pensive-facial-expression-looking-up-smiling-holding-fore-finger-her-chin-thinking-vacation-plans-exciting-future_343059-2623.jpg?semt=ais_hybrid&w=740&q=80",
      "https://www.yourtango.com/sites/default/files/image_blog/2025-07/basic-skills-deeply-respected-people-locked-in-explore-values.png",
      "https://media.istockphoto.com/id/2234112803/photo/headshot-closeup-portrait-of-european-confident-young-good-looking-middle-age-leader-trader.jpg?s=612x612&w=0&k=20&c=7aTWXSO2FvZ87r2p3bb62BtATy6wOGBBTjxpNdPVTiA=",
      "https://www.yourtango.com/sites/default/files/image_blog/2026-03/people-who-see-bigger-picture-everyday-situations-focus-cause-rather-symptoms.png",
      "https://media.istockphoto.com/id/1182329742/photo/studio-portrait-of-a-50-year-old-bearded-man-in-a-blue-shirt-on-a-black-background.jpg?s=612x612&w=0&k=20&c=1ul1YLpaEmDm99I6Fwb6joL8S3FsoxLA3lxRrvKNpA8=",
      "https://t4.ftcdn.net/jpg/04/92/68/33/360_F_492683375_re2JQpArQZQd8xUSajR2rlChqWbmvTHZ.jpg",
      "https://media.istockphoto.com/id/1354842602/photo/portrait-of-a-young-businesswoman-working-on-a-laptop-in-an-office.jpg?s=612x612&w=0&k=20&c=kfP1g2712RiaxsDriIxFo363ARlaL2D591s-22CnIo8="
    ].map((image, index) => (
      <Grid item xs={3} key={index}>
        <Box
          component="img"
          src={image}
          sx={{
            width: "100%",
            height: "90px",
            display: "block",
            borderRadius: "8px",
            objectFit: "cover"

          }}
        />
      </Grid>
    ))}


       </Grid> */}

      
  </Box>
  </Box>







    
    </div>




  )
}
