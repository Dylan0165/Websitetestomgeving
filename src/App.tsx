import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const SkyTrack = lazy(() => import('./pages/projects/SkyTrack'));
const FoxtrotFC = lazy(() => import('./pages/projects/FoxtrotFC'));
const Lumiere = lazy(() => import('./pages/projects/Lumiere'));
const Nexovault = lazy(() => import('./pages/projects/Nexovault'));
const TerraRoots = lazy(() => import('./pages/projects/TerraRoots'));
const AeroBook = lazy(() => import('./pages/projects/AeroBook'));
const Nordhaus = lazy(() => import('./pages/projects/Nordhaus'));
const Voltrex = lazy(() => import('./pages/projects/Voltrex'));
const PulseHealth = lazy(() => import('./pages/projects/PulseHealth'));
const SolanaDesk = lazy(() => import('./pages/projects/SolanaDesk'));
const Grindstone = lazy(() => import('./pages/projects/Grindstone'));
const ArchVault = lazy(() => import('./pages/projects/ArchVault'));
const WanderLog = lazy(() => import('./pages/projects/WanderLog'));
const LaunchPad = lazy(() => import('./pages/projects/LaunchPad'));
const StudioRaw = lazy(() => import('./pages/projects/StudioRaw'));
const MediVault = lazy(() => import('./pages/projects/MediVault'));
const DropZone = lazy(() => import('./pages/projects/DropZone'));
const Bloom = lazy(() => import('./pages/projects/Bloom'));
const IronFit = lazy(() => import('./pages/projects/IronFit'));
const Lexara = lazy(() => import('./pages/projects/Lexara'));
const FrameHaus = lazy(() => import('./pages/projects/FrameHaus'));
const Voxel = lazy(() => import('./pages/projects/Voxel'));
const FoodRunner = lazy(() => import('./pages/projects/FoodRunner'));
const GreenShift = lazy(() => import('./pages/projects/GreenShift'));
const ReelState = lazy(() => import('./pages/projects/ReelState'));
const TalentBridge = lazy(() => import('./pages/projects/TalentBridge'));
const ByteSchool = lazy(() => import('./pages/projects/ByteSchool'));
const VelvetBox = lazy(() => import('./pages/projects/VelvetBox'));
const CloudOps = lazy(() => import('./pages/projects/CloudOps'));
const Horizonte = lazy(() => import('./pages/projects/Horizonte'));

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<Loading />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/project/skytrack/*" element={<SkyTrack />} />
          <Route path="/project/foxtrot-fc/*" element={<FoxtrotFC />} />
          <Route path="/project/lumiere/*" element={<Lumiere />} />
          <Route path="/project/nexovault/*" element={<Nexovault />} />
          <Route path="/project/terra-roots/*" element={<TerraRoots />} />
          <Route path="/project/aerobook/*" element={<AeroBook />} />
          <Route path="/project/nordhaus/*" element={<Nordhaus />} />
          <Route path="/project/voltrex/*" element={<Voltrex />} />
          <Route path="/project/pulse-health/*" element={<PulseHealth />} />
          <Route path="/project/solana-desk/*" element={<SolanaDesk />} />
          <Route path="/project/grindstone/*" element={<Grindstone />} />
          <Route path="/project/archvault/*" element={<ArchVault />} />
          <Route path="/project/wanderlog/*" element={<WanderLog />} />
          <Route path="/project/launchpad/*" element={<LaunchPad />} />
          <Route path="/project/studio-raw/*" element={<StudioRaw />} />
          <Route path="/project/medivault/*" element={<MediVault />} />
          <Route path="/project/dropzone/*" element={<DropZone />} />
          <Route path="/project/bloom/*" element={<Bloom />} />
          <Route path="/project/ironfit/*" element={<IronFit />} />
          <Route path="/project/lexara/*" element={<Lexara />} />
          <Route path="/project/framehaus/*" element={<FrameHaus />} />
          <Route path="/project/voxel/*" element={<Voxel />} />
          <Route path="/project/foodrunner/*" element={<FoodRunner />} />
          <Route path="/project/greenshift/*" element={<GreenShift />} />
          <Route path="/project/reelstate/*" element={<ReelState />} />
          <Route path="/project/talentbridge/*" element={<TalentBridge />} />
          <Route path="/project/byteschool/*" element={<ByteSchool />} />
          <Route path="/project/velvetbox/*" element={<VelvetBox />} />
          <Route path="/project/cloudops/*" element={<CloudOps />} />
          <Route path="/project/horizonte/*" element={<Horizonte />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
