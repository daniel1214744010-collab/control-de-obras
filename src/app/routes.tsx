import { createBrowserRouter } from 'react-router';
import Root from './components/Root';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import DashboardTrabajador from './components/DashboardTrabajador';
import MisTareas from './components/MisTareas';
import ControlAvances from './components/ControlAvances';
import RegistroActividades from './components/RegistroActividades';
import ControlMateriales from './components/ControlMateriales';
import Reportes from './components/Reportes';
import Observaciones from './components/Observaciones';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Login },
      { path: 'dashboard', Component: Dashboard },
      { path: 'dashboard-trabajador', Component: DashboardTrabajador },
      { path: 'mis-tareas', Component: MisTareas },
      { path: 'mis-tareas/:id', Component: MisTareas },
      { path: 'avances', Component: ControlAvances },
      { path: 'actividades', Component: RegistroActividades },
      { path: 'materiales', Component: ControlMateriales },
      { path: 'reportes', Component: Reportes },
      { path: 'observaciones', Component: Observaciones },
    ],
  },
]);