import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { DashboardPage } from "./pages/DashboardPage";
import { LessonPage } from "./pages/LessonPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { QuizPage } from "./pages/QuizPage";
import { RolesPage } from "./pages/RolesPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<RolesPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
        <Route path="roles" element={<ProtectedRoute><RolesPage /></ProtectedRoute>} />
        <Route path="quiz/:quizId" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
        <Route path="path/:pathId" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route
          path="path/:pathId/lessons/:lessonId"
          element={<ProtectedRoute><LessonPage /></ProtectedRoute>}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
