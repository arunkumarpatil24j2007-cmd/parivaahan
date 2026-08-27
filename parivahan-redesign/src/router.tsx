import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import { Home } from './pages/Home';
import { DrivingLicence } from './pages/DrivingLicence';
import { VehicleRegistration } from './pages/VehicleRegistration';
import { PermitsTax } from './pages/PermitsTax';
import { ServiceFlow } from './pages/ServiceFlow';
import { TrackStatus } from './pages/TrackStatus';
import { LicenceDetails } from './pages/LicenceDetails';
import { CitizenDashboard } from './pages/CitizenDashboard';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'dashboard',
        element: <CitizenDashboard />
      },
      {
        path: 'driving-licence',
        element: <DrivingLicence />
      },
      {
        path: 'vehicle-registration',
        element: <VehicleRegistration />
      },
      {
        path: 'permits-tax',
        element: <PermitsTax />
      },
      {
        path: 'service/:id',
        element: <ServiceFlow />
      },
      {
        path: 'track-status',
        element: <TrackStatus />
      },
      {
        path: 'licence-details',
        element: <LicenceDetails />
      },
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
]);
