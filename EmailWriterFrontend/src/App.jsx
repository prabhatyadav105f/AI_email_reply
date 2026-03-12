import { useState } from 'react'
import './App.css'
import { 
  Box, Container, FormControl, TextField, Typography, 
  InputLabel, Select, MenuItem, Button, CircularProgress 
} from '@mui/material'
import axios from 'axios'

function App() {
  const [emailContent, setEmailContent] = useState('')
  const [tone, setTone] = useState('formal')
  const [generatedEmail, setGeneratedEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.post("http://localhost:8080/api/email/generates", {
        emailContent,
        tone
      });
      // Best practice: handle potential non-string objects from Axios
      const data = response.data;
      setGeneratedEmail(typeof data === 'string' ? data : JSON.stringify(data));
      
    } catch (err) {
      setError(err.message || "An error occurred while generating the email.");
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
        Email Reply Generator
      </Typography>

      <Box sx={{ width: '100%', mt: 2 }}>
        <TextField
          fullWidth
          label="Original Email Content"
          multiline
          rows={6}
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 3 }}
          placeholder="Paste the email you want to reply to here..."
        />

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel id="tone-label">Tone</InputLabel>
          <Select
            labelId="tone-label"
            id="tone-select"
            value={tone}
            label="Tone" // FIX: This is critical for MUI internal rendering logic
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="formal">Formal</MenuItem>
            <MenuItem value="informal">Informal</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
          </Select>
        </FormControl>

        <Button 
          variant="contained" 
          fullWidth 
          size="large"
          onClick={handleSubmit} 
          disabled={loading || !emailContent}
          sx={{ py: 1.5 }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Generate Reply'}
        </Button>
      </Box>

      {error && (
        <Typography color="error" sx={{ mt: 2, fontWeight: 'medium' }}>
          ⚠️ {error}
        </Typography>
      )}

      {generatedEmail && (
        <Box sx={{ mt: 4, width: '100%' }}>
          <Typography variant="h6" gutterBottom>
            Generated Reply:
          </Typography>
          <TextField 
            fullWidth 
            multiline 
            rows={8} 
            value={generatedEmail} // FIX: Pass content via 'value', not children
            InputProps={{ readOnly: true }} // Senior tip: prevent accidental edits
            sx={{ 
              backgroundColor: '#f9f9f9',
              '& .MuiOutlinedInput-root': { borderRadius: 2 }
            }}
          />
          <Button 
            variant="outlined" 
            sx={{ mt: 2 }} 
            onClick={() => navigator.clipboard.writeText(generatedEmail)}
          >
            Copy To Clipboard
          </Button>
        </Box>
      )}
    </Container>
  )
}

export default App