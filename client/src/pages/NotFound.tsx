import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  useEffect(() => {
    document.title = "404 — 찾으시는 페이지가 없습니다 | JUST BE(저스트비)";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
  return (
    <div className="form-shell">
      <div className="success-state">
        <div className="success-mark">
          <Compass size={34} />
        </div>
        <span className="eyebrow">404 · A DIFFERENT DIRECTION</span>
        <h1>찾으시는 페이지가 없습니다.</h1>
        <p>
          주소가 바뀌었거나, 페이지가 이동되었을 수 있습니다.
          <br />
          홈으로 돌아가 새로운 이야기를 만나보세요.
        </p>
        <Link href="/" className="button">
          <ArrowLeft size={19} />
          JUST BE 홈으로
        </Link>
      </div>
    </div>
  );
}
