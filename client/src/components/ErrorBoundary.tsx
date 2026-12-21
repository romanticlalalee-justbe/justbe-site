import { Component, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(): State {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return (
        <div className="form-shell">
          <div className="success-state">
            <span className="eyebrow">JUST BE</span>
            <h1>화면을 불러오지 못했습니다.</h1>
            <p>
              잠시 후 다시 시도해 주세요.
              <br />
              새로고침해도 문제가 계속되면 인스타그램 @actress_lala로 알려주세요.
            </p>
            <button className="button" onClick={() => window.location.reload()}>
              <RotateCcw size={19} />
              화면 새로고침
            </button>
          </div>
        </div>
      );
    return this.props.children;
  }
}
