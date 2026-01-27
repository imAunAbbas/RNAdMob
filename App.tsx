import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BenchmarkScreen from './src/screens/BenchmarkScreen';

function App(): React.JSX.Element {
  // Global initialization or splash screen could go here
  return (
    <SafeAreaProvider>
      <BenchmarkScreen />
    </SafeAreaProvider>
  );
}

export default App;
