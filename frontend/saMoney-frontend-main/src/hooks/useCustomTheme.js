import { createTheme } from '@mui/material';
export default function useCustomTheme() {
	return (
		createTheme({
			typography: {
				fontFamily: ['"Nunito sans"', 'sans-serif'].join(','),
			},

			
			
			components: {
				MuiLink: {
					styleOverrides: {
						root: {
							textDecoration: 'none',
							color: 'black'
						}	
					}
				},

				MuiButton: {
					styleOverrides: {
						root: {
							textTransform: 'none'
						} 
					}
				}
			}
		})
	);
}