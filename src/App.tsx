/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Workspace from './pages/Workspace';
import Theory from './pages/Theory';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/workspace/propped-cantilever" replace />} />
          <Route path="workspace/:module" element={<Workspace />} />
          <Route path="theory/:module" element={<Theory />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
