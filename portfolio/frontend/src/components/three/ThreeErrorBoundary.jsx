import React, { Component } from 'react';
import { StaticHeroFallback } from './StaticHeroFallback';

export class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn('Three.js WebGL canvas error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <StaticHeroFallback />;
    }
    return this.props.children;
  }
}
