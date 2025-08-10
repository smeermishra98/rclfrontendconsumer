import React, { Component } from 'react';

class ErrorBoundary extends Component {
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
    console.error('Error Boundary caught an error:', error);
    console.error('Error Boundary component stack trace:', errorInfo.componentStack);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h1>Something went wrong.</h1>
          {this.state.error && <p>Error: {this.state.error.message}</p>}
          {this.state.errorInfo && <p>{this.state.errorInfo.componentStack}</p>}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
