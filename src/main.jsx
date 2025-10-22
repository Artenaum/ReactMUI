import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider, createTheme } from '@mui/material'

const theme = createTheme({
	palette: {
		primary: {
			main: "#61dafb"
		},
		secondary: {
			main: "#00ff00"
		}
	}
})

createRoot(document.getElementById('root')).render(
	<ThemeProvider theme={theme}>
		<App />
	</ThemeProvider>
)
