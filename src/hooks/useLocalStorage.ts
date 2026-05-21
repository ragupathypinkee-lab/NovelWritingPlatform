import { useState, useEffect, useCallback } from 'react';

/**
 * localStorage 的自定义 Hook
 * 
 * 类似于 useState，但会将值持久化到 localStorage 中
 * 
 * @param key - localStorage 的键名
 * @param initialValue - 初始值（当 localStorage 中没有对应值时使用）
 * @returns [value, setValue] 元组，与 useState 相同的用法
 * 
 * @example
 * // 存储字符串
 * const [name, setName] = useLocalStorage('username', '');
 * 
 * // 存储对象
 * const [user, setUser] = useLocalStorage('user', { id: 1, name: '张三' });
 * 
 * // 存储数组
 * const [items, setItems] = useLocalStorage('items', []);
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  // 获取初始值
  const readValue = useCallback((): T => {
    // 检查是否在浏览器环境
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.warn(`从 localStorage 读取 key "${key}" 时出错:`, error);
      return initialValue;
    }
  }, [key, initialValue]);

  // 状态管理
  const [storedValue, setStoredValue] = useState<T>(readValue);

  // 更新 localStorage 和状态
  const setValue = useCallback(
    (value: T | ((prev: T) => T)): void => {
      try {
        // 允许值是一个函数，与 useState 相同
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        
        // 保存到 state
        setStoredValue(valueToStore);
        
        // 保存到 localStorage
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
          
          // 触发自定义事件，用于跨组件同步
          window.dispatchEvent(
            new StorageEvent('storage', {
              key,
              newValue: JSON.stringify(valueToStore),
            })
          );
        }
      } catch (error) {
        console.warn(`保存到 localStorage key "${key}" 时出错:`, error);
      }
    },
    [key, storedValue]
  );

  // 监听其他标签页的 storage 变化
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === key && event.newValue !== null) {
        try {
          setStoredValue(JSON.parse(event.newValue) as T);
        } catch (error) {
          console.warn(`解析 storage 事件值时出错:`, error);
        }
      }
    };

    // 只在浏览器环境添加监听
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange);
      return () => window.removeEventListener('storage', handleStorageChange);
    }
  }, [key]);

  // 当 key 改变时重新读取值
  useEffect(() => {
    setStoredValue(readValue());
  }, [key, readValue]);

  return [storedValue, setValue];
}

export default useLocalStorage;
