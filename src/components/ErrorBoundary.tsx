import { Component, type ErrorInfo, type ReactNode } from 'react';
import { buildWhatsAppUrl } from '../config/store';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('AR Collection UI Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#542c5f] text-[#f5f1e8] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#3e1e47] border border-[#c7e84b]/40 p-6 text-center space-y-4 shadow-2xl">
            <img
              src="/images/ar-logo.png"
              alt="AR Collection"
              className="w-14 h-14 mx-auto object-contain"
            />
            <h1 className="font-display text-xl font-bold">
              Something went wrong
            </h1>
            <p className="text-xs text-[#f5f1e8]/75">
              Please reload the page or message us directly on WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="flex-1 py-2.5 px-4 rounded-md bg-[#c7e84b] text-[#26132c] font-bold text-xs cursor-pointer"
              >
                Reload Store
              </button>
              <a
                href={buildWhatsAppUrl('Hi AR Collection! I need help with an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-md border border-[#f5f1e8]/25 text-[#f5f1e8] font-semibold text-xs"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
