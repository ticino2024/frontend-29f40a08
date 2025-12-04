import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Box, Button, Typography } from '@mui/material'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class AppErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Unexpected UI error', error, errorInfo)
  }

  private handleReset = () => {
    this.setState({ hasError: false })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          minHeight="100vh"
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          gap={3}
        >
          <Typography variant="h4">Something went wrong</Typography>
          <Typography color="text.secondary" maxWidth={420} textAlign="center">
            The interface hit an unexpected state. Reload to continue working or contact support if the issue persists.
          </Typography>
          <Button variant="contained" onClick={this.handleReset}>
            Reload
          </Button>
        </Box>
      )
    }

    return this.props.children
  }
}
