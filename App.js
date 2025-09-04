import Toast from 'react-native-toast-message';
import AppNavigator from './src/AppNavigator';
import { CategoryProvider } from './src/contexts/CategoryContext';

export default function App() {
	return (
    <CategoryProvider>
      <AppNavigator />
      <Toast /> 
    </CategoryProvider>
  );
}
