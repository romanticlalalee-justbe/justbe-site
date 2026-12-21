import { Suspense, lazy } from "react";
import { Redirect, Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import SiteLayout from "./components/SiteLayout";
import { SiteContentProvider } from "./lib/SiteContent";
import Home from "./pages/Home";
import { About } from "./pages/Brand";
import BrandLinePage from "./pages/BrandLinePage";
import Programs, { ProgramDetail } from "./pages/Programs";
import Apply from "./pages/Apply";
import Join from "./pages/Join";
import Corporate from "./pages/Corporate";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

const Gallery = lazy(() => import("./pages/Gallery"));
const Journal = lazy(() => import("./pages/Journal"));
const ArticlePage = lazy(() =>
  import("./pages/Journal").then(module => ({ default: module.ArticlePage }))
);

export default function App() {
  return (
    <ErrorBoundary>
      <SiteContentProvider>
        <SiteLayout>
          <Suspense
            fallback={
              <div className="page-shell" role="status">
                화면을 불러오고 있습니다…
              </div>
            }
          >
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/about" component={About} />
              <Route path="/acting"><Redirect to="/brands/academy" /></Route>
              <Route path="/coaching"><Redirect to="/brands/academy" /></Route>
              <Route path="/studio"><Redirect to="/brands/studio" /></Route>
              <Route path="/insight"><Redirect to="/magazine" /></Route>
              <Route path="/brands/movement"><Redirect to="/brands/academy" /></Route>
              <Route path="/brands/coaching"><Redirect to="/brands/academy" /></Route>
              <Route path="/brands/:id">{params => <BrandLinePage id={params.id} />}</Route>
              <Route path="/programs" component={Programs} />
              <Route path="/programs/:id">
                {params => <ProgramDetail id={params.id} />}
              </Route>
              <Route path="/apply/:id">
                {params => <Apply key={params.id} id={params.id} />}
              </Route>
              <Route path="/join" component={Join} />
              <Route path="/corporate" component={Corporate} />
              <Route path="/gallery" component={Gallery} />
              <Route path="/magazine" component={Journal} />
              <Route path="/magazine/:id">
                {params => <ArticlePage id={params.id} />}
              </Route>
              <Route path="/admin" component={Admin} />
              <Route path="/404" component={NotFound} />
              <Route component={NotFound} />
            </Switch>
          </Suspense>
        </SiteLayout>
      </SiteContentProvider>
    </ErrorBoundary>
  );
}
