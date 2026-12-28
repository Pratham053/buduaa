import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="px-6 py-24 text-center">
        <h1 className="font-display text-5xl">SOMETHING BROKE</h1>
        <p className="mt-4 text-pink">{this.state.error.message}</p>
        <a href="/" className="mt-6 inline-block underline">Go home</a>
      </div>
    );
  }
}