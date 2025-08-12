import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ReactHooksGuide from "../Pages/Hooks/ReactHooksGuide";
import HookUseCase from "Pages/Hooks/HooksUseCase";
import AxiosDemo from "Pages/Networking/AxiosDemo";
import FetchDemo from "Pages/Networking/FetchDemo";
import FetchVsAxiosComparison from "Pages/Networking/AxiosFetchComparison";
import AxiosInterceptorsExplanation from "Pages/Networking/AxiosInterceptors";
import ReduxIntro from "Pages/Redux/Redux";
import ThunkMiddleware from "Pages/Redux/ThunkMiddleware";
import HashRoutingStudy from "Pages/Routing/HashRouting";
import BrowserRoutingStudy from "Pages/Routing/BrowserRouting";
import ReactHooksStudy from "Pages/Hooks/UseCallback";

const HOCDemo = lazy(() => import("../Pages/Advanced/HOCDemo"));
const WhatIsReact = lazy(() => import("../Pages/Introduction/WhatIsReact"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Navigate to="/introduction" replace />} />
        <Route path="/introduction" element={<WhatIsReact />} />
        <Route path="hooks/hooksGuide" element={<ReactHooksGuide />} />
        <Route path="hooks/hooksUseCase" element={<HookUseCase />} />
        <Route path="hooks/hooksUseCallBack" element={<ReactHooksStudy />} />
        <Route path="/hoc" element={<HOCDemo />} />
        <Route path="/networking/axios" element={<AxiosDemo />} />
        <Route path="/networking/fetch" element={<FetchDemo />} />
        <Route
          path="/networking/AxiosVsFetch"
          element={<FetchVsAxiosComparison />}
        />
        <Route
          path="/networking/AxiosInterceptorsExplanation"
          element={<AxiosInterceptorsExplanation />}
        />
        <Route path="redux/ReduxIntro" element={<ReduxIntro />} />
        <Route path="redux/ThunkMiddleware" element={<ThunkMiddleware />} />
        <Route path="route/HashRoute" element={<HashRoutingStudy />} />
        <Route path="route/BrowserRoute" element={<BrowserRoutingStudy />} />
        <Route path="*" element={<Navigate to="/introduction" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
