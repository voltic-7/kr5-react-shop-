import { createTheme } from '@mui/material/styles';

/**
 * Тема Material UI в классической палитре FootballShop (светлая по умолчанию).
 */
export function createShopTheme(mode = 'light') {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#3b82f6' : '#0057b8',
        dark: isDark ? '#2563eb' : '#00428d'
      },
      secondary: {
        main: isDark ? '#64748b' : '#495057'
      },
      success: {
        main: isDark ? '#22c55e' : '#198754'
      },
      error: {
        main: isDark ? '#ef4444' : '#dc3545'
      },
      divider: isDark ? '#2d3748' : '#dee2e6',
      background: {
        default: isDark ? '#121316' : '#f8f9fa',
        paper: isDark ? '#1e222b' : '#ffffff'
      },
      text: {
        primary: isDark ? '#e2e8f0' : '#333333',
        secondary: isDark ? '#94a3b8' : '#55595c'
      }
    },
    shape: {
      borderRadius: 4
    },
    typography: {
      fontFamily: 'Arial, Helvetica, sans-serif'
    },
    components: {
      MuiPaper: {
        defaultProps: {
          elevation: 0
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none'
          }
        }
      },
      MuiCard: {
        defaultProps: {
          elevation: 0
        }
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true
        },
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 4
          }
        }
      }
    }
  });
}

export const muiTheme = createShopTheme('light');
