import React, { lazy, Suspense, Component } from 'react';
import { PageLoader } from '../components/common/PageLoader';

const ClassicHome = lazy(() => import('./ClassicHome/ClassicHome'));
const TerminalHome = lazy(() => import('./TerminalHome/TerminalHome'));
const AstralHome = lazy(() => import('./AstralHome/AstralHome'));

const templateMap = {
  classic: ClassicHome,
  terminal: TerminalHome,
  astral: AstralHome
};

// Safe Error Boundary to prevent template crashes
class TemplateErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Template rendering error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Safe default fallback to ClassicHome
      return (
        <Suspense fallback={<PageLoader />}>
          <ClassicHome data={this.props.data} />
        </Suspense>
      );
    }
    return this.props.children;
  }
}

export const HomeTemplateRenderer = ({ template = 'classic', data }) => {
  const SelectedTemplate = templateMap[template] || ClassicHome;

  return (
    <TemplateErrorBoundary data={data}>
      <Suspense fallback={<PageLoader />}>
        <SelectedTemplate data={data} />
      </Suspense>
    </TemplateErrorBoundary>
  );
};
