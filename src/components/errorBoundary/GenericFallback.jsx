// export default function Fallback({ error, resetErrorBoundary }) {
//   return (
//     <div>
//       <h2>Something went wrong:</h2>
//       <pre>{error.message}</pre>
//       <button onClick={resetErrorBoundary}>Try Again</button>
//     </div>
//   );
// }

import React from "react";
import { Box, Typography, Button } from "@mui/material";

class Fallback extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by ErrorBoundary:", error, errorInfo);

    this.setState({
      error,
      errorInfo,
    });
  }

  extractFileInfo(stack) {
    if (!stack) return null;

    const match = stack.match(/(\/.*\.jsx?|\.tsx?):\d+:\d+/);
    return match ? match[0] : "Location not available";
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const fileLocation = this.extractFileInfo(
        this.state.error?.stack
      );

      return (
        <Box
          sx={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#111",
            color: "#fff",
            p: 4,
          }}
        >
          <Typography variant="h4" color="error" gutterBottom>
            Something went wrong
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>Error:</strong> {this.state.error?.message}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <strong>File Location:</strong> {fileLocation}
          </Typography>

          <Typography
            sx={{
              maxWidth: 800,
              overflow: "auto",
              background: "#222",
              p: 2,
              borderRadius: 2,
              fontSize: 12,
            }}
          >
            {this.state.errorInfo?.componentStack}
          </Typography>

          <Button
            variant="contained"
            color="error"
            sx={{ mt: 3 }}
            onClick={this.handleReload}
          >
            Reload Page
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default Fallback;