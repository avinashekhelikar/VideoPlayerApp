import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function useAsyncStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(initialValue);

  useEffect(() => {
    (async () => {
      const item = await AsyncStorage.getItem(key);
      if (item) setStoredValue(JSON.parse(item));
    })();
  }, [key]);

  const setValue = async value => {
    setStoredValue(value);
    await AsyncStorage.setItem(key, JSON.stringify(value));
  };

  return [storedValue, setValue];
}
