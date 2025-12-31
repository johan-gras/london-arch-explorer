import { Component } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null })
    if (this.props.onRetry) {
      this.props.onRetry()
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full flex items-center justify-center bg-void">
          <div className="text-center p-8 max-w-md">
            <AlertTriangle className="w-16 h-16 text-orange mx-auto mb-6" />
            <h2 className="text-xl font-bold uppercase tracking-brutal text-concrete mb-4">
              Something went wrong
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              {this.props.fallbackMessage ||
                'An error occurred while rendering this component. Please try again.'}
            </p>
            <button
              onClick={this.handleRetry}
              className="flex items-center gap-2 mx-auto px-6 py-3 bg-orange text-void font-bold uppercase text-sm tracking-wider hover:bg-orange/90 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <pre className="mt-6 p-4 bg-red-900/20 border border-red-900 text-left text-xs text-red-300 overflow-auto">
                {this.state.error.toString()}
              </pre>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
