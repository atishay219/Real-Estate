"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
  title?: string;
  description?: string;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("WebGL render error:", error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_55%_45%,rgba(200,169,106,0.14),rgba(18,20,23,1)_70%)] px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold mb-2">
            3D Graphics Unavailable
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-ivory">
            {this.props.title ?? "Interactive 3D View Paused"}
          </h3>
          <p className="mt-3 max-w-md text-xs sm:text-sm text-ivory/70 leading-relaxed">
            {this.props.description ??
              "Your browser temporarily paused WebGL graphics (for example due to multiple open 3D tabs). Close unused 3D tabs and retry."}
          </p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="mt-6 inline-flex items-center gap-2 rounded-sm border border-gold/60 bg-charcoal/80 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-charcoal transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retry 3D View
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
