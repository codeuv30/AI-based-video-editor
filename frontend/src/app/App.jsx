import { ColorContextProvider } from '../shared/contexts/ColorContext';
import { MotionConfig } from 'motion/react';
import './App.css';
import { RouterProvider } from 'react-router';
import { routes } from './app.routes';

function App() {
  return (
    <ColorContextProvider>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={routes} />
      </MotionConfig>
    </ColorContextProvider>
  );
}

export default App;