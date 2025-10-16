import { Padding } from '@mui/icons-material'
import { Box, Stack } from '@mui/material'
import React from 'react'

function Footers() {
  return (
    <div>
     <Box style={{backgroundColor:'skyblue',Padding:'40px'}}>
      
<Stack
  direction="column"
  spacing={3}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <h3>Contact Us</h3>
  <h6>rbuilder@gmail.com</h6>
  <h6>8999921448</h6>
  <p>Connect with us</p>
  Designed and Built with love using React
</Stack>
     </Box>
    </div>
  )
}

export default Footers
