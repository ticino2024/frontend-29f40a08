import { Box, Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

export const NotFoundPage = () => {
  const navigate = useNavigate()
  return (
    <Box minHeight="60vh" display="flex" flexDirection="column" alignItems="center" justifyContent="center" gap={2}>
      <Typography variant="h3">Lost in space</Typography>
      <Typography color="text.secondary" maxWidth={420} textAlign="center">
        We could not find the view you were looking for.
      </Typography>
      <Button variant="contained" onClick={() => navigate('/')}>Return home</Button>
    </Box>
  )
}
