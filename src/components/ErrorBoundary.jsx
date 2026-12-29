import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Ошибка в дереве компонентов:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div id="error-box" role="alert">
          Произошла ошибка при отображении интерфейса. Обновите страницу.
        </div>
      );
    }
    return this.props.children;
  }
}
